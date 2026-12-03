#!/usr/bin/env python3
"""
deborah_harris_claim_engine.py
Nimbus Roofing & General Contractors - Forensic Insurance Claim & Supplement Engine
Deborah Harris / Horace Mann Insurance Company Claim Reconciliation
"""

import json
from dataclasses import dataclass, asdict
from typing import List, Optional


@dataclass
class LineItem:
    item_id: int
    category: str
    description: str
    carrier_qty: float
    carrier_unit: str
    carrier_rate: float
    carrier_total: float
    nimbus_qty: float
    nimbus_unit: str
    nimbus_rate: float
    nimbus_total: float
    upgrade_code_note: str

    @property
    def variance(self) -> float:
        return self.nimbus_total - self.carrier_total


class ClaimReconciliationEngine:
    def __init__(
        self,
        insured_name: str,
        property_address: str,
        carrier_name: str,
        claim_number: str,
        claim_rep: str,
        price_list: str,
        tax_rate: float = 0.0825,
        overhead_rate: float = 0.20,
        profit_rate: float = 0.10,
        depreciation: float = 0.00,
        deductible: float = 0.00,
    ):
        self.insured_name = insured_name
        self.property_address = property_address
        self.carrier_name = carrier_name
        self.claim_number = claim_number
        self.claim_rep = claim_rep
        self.price_list = price_list

        self.tax_rate = tax_rate
        self.overhead_rate = overhead_rate
        self.profit_rate = profit_rate
        self.depreciation = depreciation
        self.deductible = deductible

        self.line_items: List[LineItem] = []

    def add_line_item(self, item: LineItem):
        self.line_items.append(item)

    def calculate_financials(self) -> dict:
        carrier_base = sum(item.carrier_total for item in self.line_items)
        nimbus_base = sum(item.nimbus_total for item in self.line_items)
        variance_base = nimbus_base - carrier_base

        # Sales Tax (8.25%)
        carrier_tax = carrier_base * self.tax_rate
        nimbus_tax = nimbus_base * self.tax_rate
        variance_tax = nimbus_tax - carrier_tax

        # General Contractor Overhead (20%)
        carrier_overhead = carrier_base * self.overhead_rate
        nimbus_overhead = nimbus_base * self.overhead_rate
        variance_overhead = nimbus_overhead - carrier_overhead

        # General Contractor Profit (10%)
        carrier_profit = carrier_base * self.profit_rate
        nimbus_profit = nimbus_base * self.profit_rate
        variance_profit = nimbus_profit - carrier_profit

        # Replacement Cost Value (RCV)
        carrier_rcv = (
            carrier_base + carrier_tax + carrier_overhead + carrier_profit
        )
        nimbus_rcv = nimbus_base + nimbus_tax + nimbus_overhead + nimbus_profit
        variance_rcv = nimbus_rcv - carrier_rcv

        # Actual Cash Value (ACV)
        carrier_acv = carrier_rcv - self.depreciation
        nimbus_acv = nimbus_rcv - self.depreciation
        variance_acv = nimbus_acv - carrier_acv

        # Net Claim Settlement Total
        carrier_net = carrier_acv - self.deductible
        nimbus_net = nimbus_acv - self.deductible
        variance_net = nimbus_net - carrier_net

        return {
            "base_subtotal": (carrier_base, nimbus_base, variance_base),
            "sales_tax": (carrier_tax, nimbus_tax, variance_tax),
            "overhead": (carrier_overhead, nimbus_overhead, variance_overhead),
            "profit": (carrier_profit, nimbus_profit, variance_profit),
            "rcv": (carrier_rcv, nimbus_rcv, variance_rcv),
            "acv": (carrier_acv, nimbus_acv, variance_acv),
            "net_claim": (carrier_net, nimbus_net, variance_net),
        }

    def print_reconciliation_report(self):
        financials = self.calculate_financials()

        print("=" * 115)
        print(f"FORENSIC RECONCILIATION & SUPPLEMENT DEMAND REPORT")
        print(f"Insured: {self.insured_name} | Carrier: {self.carrier_name}")
        print(f"Claim #: {self.claim_number} | Adjuster: {self.claim_rep} | Price List: {self.price_list}")
        print(f"Property Address: {self.property_address}")
        print("=" * 115)
        print(f"{'#':<3} | {'Description':<52} | {'Carrier Total':<14} | {'Nimbus Scope':<14} | {'Variance':<12}")
        print("-" * 115)

        for item in self.line_items:
            sign = "+" if item.variance > 0 else ""
            print(
                f"{item.item_id:<3} | {item.description[:52]:<52} | "
                f"${item.carrier_total:>11.2f} | "
                f"\033[1m${item.nimbus_total:>11.2f}\033[0m | "
                f"\033[1m{sign}${item.variance:>9.2f}\033[0m"
            )

        print("-" * 115)
        print(f"{'FINANCIAL RECONCILIATION SUMMARY':<57} | {'Carrier Scope':<14} | {'Variance':<14} | {'Nimbus Scope':<16}")
        print("=" * 115)

        def print_row(label, carrier, var, nimbus, is_deduction=False):
            var_sign = "+" if var > 0 else ""
            prefix = "-" if is_deduction else ""
            print(
                f"{label:<57} | "
                f"{prefix}${abs(carrier):>11.2f}  | "
                f"\033[1m{var_sign}${var:>11.2f}\033[0m  | "
                f"\033[1m{prefix}${abs(nimbus):>13.2f}\033[0m"
            )

        b_c, b_n, b_v = financials["base_subtotal"]
        print_row("Base Subtotal", b_c, b_v, b_n)

        t_c, t_n, t_v = financials["sales_tax"]
        print_row(f"Sales Tax ({self.tax_rate * 100:.2f}%)", t_c, t_v, t_n)

        o_c, o_n, o_v = financials["overhead"]
        print_row(f"General Contractor Overhead ({self.overhead_rate * 100:.0f}%)", o_c, o_v, o_n)

        p_c, p_n, p_v = financials["profit"]
        print_row(f"General Contractor Profit ({self.profit_rate * 100:.0f}%)", p_c, p_v, p_n)

        r_c, r_n, r_v = financials["rcv"]
        print_row("Replacement Cost Value (RCV)", r_c, r_v, r_n)

        print_row("Less: Depreciation", self.depreciation, 0.0, self.depreciation, is_deduction=True)

        a_c, a_n, a_v = financials["acv"]
        print_row("Actual Cash Value (ACV)", a_c, a_v, a_n)

        print_row("Less: Homeowner Deductible", self.deductible, 0.0, self.deductible, is_deduction=True)

        n_c, n_n, n_v = financials["net_claim"]
        print("=" * 115)
        print_row("Net Claim Settlement Total", n_c, n_v, n_n)
        print("=" * 115)


def build_deborah_harris_engine() -> ClaimReconciliationEngine:
    engine = ClaimReconciliationEngine(
        insured_name="Deborah Harris",
        property_address="227 Cheyenne Trl, Trenton, TX 75490",
        carrier_name="Horace Mann Insurance Company",
        claim_number="PR02114498",
        claim_rep="Paul Teager",
        price_list="TXSH8X_APR26",
        tax_rate=0.0825,
        overhead_rate=0.20,
        profit_rate=0.10,
        depreciation=4250.00,
        deductible=5000.00,
    )

    # 1. Deck Tear-Off
    engine.add_line_item(
        LineItem(
            item_id=1,
            category="Roofing",
            description="Tear-Off / Complete Deck Removal of Existing Shingles",
            carrier_qty=34.71,
            carrier_unit="SQ",
            carrier_rate=68.23,
            carrier_total=2368.26,
            nimbus_qty=34.71,
            nimbus_unit="SQ",
            nimbus_rate=78.50,
            nimbus_total=2724.74,
            upgrade_code_note="Market rate adjustment for 10-man tactical team deck tear-off and multi-point substrate inspection.",
        )
    )

    # 2. Owens Corning Duration Flex Class 3 Shingle Upgrade
    engine.add_line_item(
        LineItem(
            item_id=2,
            category="Roofing System",
            description="Owens Corning Duration Flex Class 3 Impact-Resistant Shingle Upgrade",
            carrier_qty=34.71,
            carrier_unit="SQ",
            carrier_rate=285.17,
            carrier_total=9898.25,
            nimbus_qty=39.92,
            nimbus_unit="SQ",
            nimbus_rate=325.00,
            nimbus_total=12974.00,
            upgrade_code_note="Product upgrade to Owens Corning Class 3 Impact-Resistant shingles with 15% complex roof geometry waste factor.",
        )
    )

    # 3. Ice & Water Shield (IRC R905.2.8.2)
    engine.add_line_item(
        LineItem(
            item_id=3,
            category="Code Requirement",
            description="IRC R905.2.8.2 Self-Adhering Ice & Water Shield Barrier (Valleys & Eaves)",
            carrier_qty=0.00,
            carrier_unit="LF",
            carrier_rate=0.00,
            carrier_total=0.00,
            nimbus_qty=254.00,
            nimbus_unit="LF",
            nimbus_rate=4.87,
            nimbus_total=1236.98,
            upgrade_code_note="Mandatory Texas Building Code (IRC R905.2.8.2) ice & water barrier installation across eaves, valleys, and vulnerable joints.",
        )
    )

    # 4. Momentum Solar Decouple
    engine.add_line_item(
        LineItem(
            item_id=4,
            category="Specialty Trade",
            description="Momentum Solar 16-Panel Photovoltaic Array Extraction & Storage",
            carrier_qty=0.00,
            carrier_unit="EA",
            carrier_rate=0.00,
            carrier_total=0.00,
            nimbus_qty=16.00,
            nimbus_unit="EA",
            nimbus_rate=175.00,
            nimbus_total=2800.00,
            upgrade_code_note="Preferred trade decoupling and secure garage staging of 16 solar panels to prevent debris damage during teardown.",
        )
    )

    # 5. Seamless Gutters
    engine.add_line_item(
        LineItem(
            item_id=5,
            category="Peripherals",
            description="Seamless Aluminum Gutters & Downspouts (On-Site Extrusion)",
            carrier_qty=200.00,
            carrier_unit="LF",
            carrier_rate=11.50,
            carrier_total=2300.00,
            nimbus_qty=254.00,
            nimbus_unit="LF",
            nimbus_rate=13.75,
            nimbus_total=3492.50,
            upgrade_code_note="Enrique Gutter Co. mobile rig custom on-site extrusion of 254 LF seamless white aluminum gutters post-roof build.",
        )
    )

    # 6. Window Screens & AC Fins
    engine.add_line_item(
        LineItem(
            item_id=6,
            category="Peripherals",
            description="Rear Elevation Custom Window Screens & AC Condenser Fin Combing",
            carrier_qty=2.00,
            carrier_unit="EA",
            carrier_rate=65.00,
            carrier_total=130.00,
            nimbus_qty=4.00,
            nimbus_unit="EA",
            nimbus_rate=85.00,
            nimbus_total=340.00,
            upgrade_code_note="Field data sweep correction: added 4 rear elevation window screens and left elevation fan guard calibration.",
        )
    )

    # 7. Building Permits & Final QA
    engine.add_line_item(
        LineItem(
            item_id=7,
            category="Compliance",
            description="City of Trenton / Fannin County Building Permits & Final QA Inspection",
            carrier_qty=0.00,
            carrier_unit="EA",
            carrier_rate=0.00,
            carrier_total=0.00,
            nimbus_qty=1.00,
            nimbus_unit="EA",
            nimbus_rate=350.00,
            nimbus_total=350.00,
            upgrade_code_note="Municipal building permit fees and mandatory post-build 20-point property and attic connection audit.",
        )
    )

    return engine


if __name__ == "__main__":
    claim_engine = build_deborah_harris_engine()
    claim_engine.print_reconciliation_report()
