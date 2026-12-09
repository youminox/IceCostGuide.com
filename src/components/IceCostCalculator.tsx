"use client";

import { useMemo, useState } from "react";
import AmazonCard from "@/components/AmazonCard";
import { FEATURED_AMAZON_PRODUCTS } from "@/lib/amazon";

export default function IceCostCalculator() {
  const [dailyLbs, setDailyLbs] = useState(140);
  const [operatingMonths, setOperatingMonths] = useState(12);
  const [daysPerWeek, setDaysPerWeek] = useState(6);
  const [bagWeightLbs, setBagWeightLbs] = useState(20);
  const [bagPriceUsd, setBagPriceUsd] = useState(4.25);

  const [machinePriceUsd, setMachinePriceUsd] = useState(2150);
  const [electricityRate, setElectricityRate] = useState(0.16);
  const [kwhPer100Lb, setKwhPer100Lb] = useState(5.6);
  const [waterCostPer1000Gal, setWaterCostPer1000Gal] = useState(9.5);
  const [galPer100Lb, setGalPer100Lb] = useState(18);
  const [annualFilterUsd, setAnnualFilterUsd] = useState(160);
  const [annualMaintUsd, setAnnualMaintUsd] = useState(180);

  const calc = useMemo(() => {
    const operatingDaysPerMonth = daysPerWeek * 4.333;
    const annualOperatingDays = operatingDaysPerMonth * operatingMonths;
    const annualLbs = Math.max(1, dailyLbs * annualOperatingDays);
    const monthlyLbs = annualLbs / Math.max(1, operatingMonths);

    const baggedCostPerLb = bagPriceUsd / Math.max(1, bagWeightLbs);
    const annualBaggedCost = annualLbs * baggedCostPerLb;

    const electricityCostPerLb = (kwhPer100Lb / 100) * electricityRate;
    const waterCostPerLb = (galPer100Lb / 100) * (waterCostPer1000Gal / 1000);
    const annualUtilityCost = annualLbs * (electricityCostPerLb + waterCostPerLb);
    const annualUpkeepCost = annualFilterUsd + annualMaintUsd;
    const annualMachineOperatingCost = annualUtilityCost + annualUpkeepCost;
    const machineOperatingCostPerLb = annualMachineOperatingCost / annualLbs;

    const annualSavings = annualBaggedCost - annualMachineOperatingCost;
    const monthlySavings = annualSavings / Math.max(1, operatingMonths);
    const isMachineCheaper = annualSavings > 0;
    const paybackMonths = isMachineCheaper
      ? machinePriceUsd / monthlySavings
      : null;

    const threeYearNet = annualSavings * 3 - machinePriceUsd;
    const fiveYearNet = annualSavings * 5 - machinePriceUsd;

    const recommendedProduct =
      dailyLbs <= 140
        ? FEATURED_AMAZON_PRODUCTS[0]
        : dailyLbs <= 350
        ? FEATURED_AMAZON_PRODUCTS[1]
        : FEATURED_AMAZON_PRODUCTS[2];

    return {
      annualLbs,
      monthlyLbs,
      baggedCostPerLb,
      machineOperatingCostPerLb,
      annualBaggedCost,
      annualUtilityCost,
      annualUpkeepCost,
      annualMachineOperatingCost,
      annualSavings,
      monthlySavings,
      isMachineCheaper,
      paybackMonths,
      threeYearNet,
      fiveYearNet,
      recommendedProduct,
    };
  }, [
    dailyLbs,
    operatingMonths,
    daysPerWeek,
    bagWeightLbs,
    bagPriceUsd,
    machinePriceUsd,
    electricityRate,
    kwhPer100Lb,
    waterCostPer1000Gal,
    galPer100Lb,
    annualFilterUsd,
    annualMaintUsd,
  ]);

  return (
    <section
      id="calculator"
      className="rounded-3xl border border-sky-200 bg-white p-6 shadow-lg sm:p-8"
    >
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-slate-100 pb-5">
        <div>
          <span className="inline-flex items-center rounded-full bg-sky-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-sky-800">
            US Commercial Ice ROI Calculator
          </span>
          <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
            Bagged Ice vs. Commercial Ice Machine Cost Per Pound
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Built for US coffee shops, beverage stands, and catering operators. Adjust your daily consumption, operating months, and local utility rates.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              setDailyLbs(90);
              setOperatingMonths(12);
              setDaysPerWeek(6);
              setMachinePriceUsd(1450);
            }}
            className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-sky-50"
          >
            Coffee Shop (90 lb/day)
          </button>
          <button
            type="button"
            onClick={() => {
              setDailyLbs(220);
              setOperatingMonths(7);
              setDaysPerWeek(6);
              setMachinePriceUsd(2650);
            }}
            className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-sky-50"
          >
            Seasonal Beverage Stand (7 mo)
          </button>
          <button
            type="button"
            onClick={() => {
              setDailyLbs(450);
              setOperatingMonths(10);
              setDaysPerWeek(5);
              setMachinePriceUsd(3900);
            }}
            className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-sky-50"
          >
            Catering Operation (450 lb/day)
          </button>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Inputs */}
        <div className="space-y-6 lg:col-span-7">
          <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 sm:p-5">
            <h3 className="text-sm font-bold uppercase tracking-wide text-slate-800">
              1. Ice Demand &amp; Operating Schedule
            </h3>
            <div className="mt-3 grid gap-4 sm:grid-cols-3">
              <label className="block">
                <span className="text-xs font-semibold text-slate-600">
                  Daily Ice Use (lbs/day)
                </span>
                <input
                  type="number"
                  min={10}
                  max={5000}
                  value={dailyLbs}
                  onChange={(e) => setDailyLbs(Math.max(10, Number(e.target.value) || 0))}
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-900"
                />
              </label>
              <label className="block">
                <span className="text-xs font-semibold text-slate-600">
                  Months Open / Year
                </span>
                <input
                  type="number"
                  min={1}
                  max={12}
                  value={operatingMonths}
                  onChange={(e) =>
                    setOperatingMonths(Math.min(12, Math.max(1, Number(e.target.value) || 1)))
                  }
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-900"
                />
              </label>
              <label className="block">
                <span className="text-xs font-semibold text-slate-600">
                  Days Open / Week
                </span>
                <input
                  type="number"
                  min={1}
                  max={7}
                  value={daysPerWeek}
                  onChange={(e) =>
                    setDaysPerWeek(Math.min(7, Math.max(1, Number(e.target.value) || 1)))
                  }
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-900"
                />
              </label>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 sm:p-5">
            <h3 className="text-sm font-bold uppercase tracking-wide text-slate-800">
              2. Bagged Ice Supply Cost
            </h3>
            <div className="mt-3 grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="text-xs font-semibold text-slate-600">
                  Bag Weight (lbs)
                </span>
                <input
                  type="number"
                  min={5}
                  max={100}
                  value={bagWeightLbs}
                  onChange={(e) => setBagWeightLbs(Math.max(1, Number(e.target.value) || 1))}
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-900"
                />
              </label>
              <label className="block">
                <span className="text-xs font-semibold text-slate-600">
                  Price per Bag ($ USD)
                </span>
                <input
                  type="number"
                  min={0.5}
                  step={0.05}
                  value={bagPriceUsd}
                  onChange={(e) => setBagPriceUsd(Math.max(0.1, Number(e.target.value) || 0.1))}
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-900"
                />
              </label>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 sm:p-5">
            <h3 className="text-sm font-bold uppercase tracking-wide text-slate-800">
              3. Ice Machine Price, Utilities &amp; Maintenance
            </h3>
            <div className="mt-3 grid gap-4 sm:grid-cols-3">
              <label className="block">
                <span className="text-xs font-semibold text-slate-600">
                  Equipment Price ($)
                </span>
                <input
                  type="number"
                  min={200}
                  step={50}
                  value={machinePriceUsd}
                  onChange={(e) => setMachinePriceUsd(Math.max(100, Number(e.target.value) || 0))}
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-900"
                />
              </label>
              <label className="block">
                <span className="text-xs font-semibold text-slate-600">
                  Electricity ($/kWh)
                </span>
                <input
                  type="number"
                  min={0.05}
                  step={0.01}
                  value={electricityRate}
                  onChange={(e) => setElectricityRate(Math.max(0.01, Number(e.target.value) || 0.01))}
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-900"
                />
              </label>
              <label className="block">
                <span className="text-xs font-semibold text-slate-600">
                  Power (kWh / 100 lb)
                </span>
                <input
                  type="number"
                  min={2}
                  step={0.1}
                  value={kwhPer100Lb}
                  onChange={(e) => setKwhPer100Lb(Math.max(1, Number(e.target.value) || 1))}
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-900"
                />
              </label>
              <label className="block">
                <span className="text-xs font-semibold text-slate-600">
                  Water+Sewer ($/1k gal)
                </span>
                <input
                  type="number"
                  min={1}
                  step={0.5}
                  value={waterCostPer1000Gal}
                  onChange={(e) => setWaterCostPer1000Gal(Math.max(0, Number(e.target.value) || 0))}
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-900"
                />
              </label>
              <label className="block">
                <span className="text-xs font-semibold text-slate-600">
                  Annual Filters ($)
                </span>
                <input
                  type="number"
                  min={0}
                  step={10}
                  value={annualFilterUsd}
                  onChange={(e) => setAnnualFilterUsd(Math.max(0, Number(e.target.value) || 0))}
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-900"
                />
              </label>
              <label className="block">
                <span className="text-xs font-semibold text-slate-600">
                  Annual Maintenance ($)
                </span>
                <input
                  type="number"
                  min={0}
                  step={10}
                  value={annualMaintUsd}
                  onChange={(e) => setAnnualMaintUsd(Math.max(0, Number(e.target.value) || 0))}
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-900"
                />
              </label>
            </div>
          </div>
        </div>

        {/* Outputs */}
        <div className="flex flex-col justify-between gap-5 lg:col-span-5">
          <div className="rounded-2xl bg-[#0b192c] p-6 text-white shadow-md">
            <div className="text-xs font-bold uppercase tracking-wider text-sky-300">
              Cost Per Pound Comparison
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-white/10 p-3.5">
                <div className="text-xs text-slate-300">Bagged Ice / lb</div>
                <div className="mt-1 text-2xl font-extrabold text-amber-300">
                  ${calc.baggedCostPerLb.toFixed(3)}
                </div>
                <div className="text-[11px] text-slate-300">
                  ${calc.annualBaggedCost.toLocaleString("en-US", { maximumFractionDigits: 0 })}/yr
                </div>
              </div>
              <div className="rounded-xl bg-white/10 p-3.5">
                <div className="text-xs text-slate-300">Machine Ice / lb</div>
                <div className="mt-1 text-2xl font-extrabold text-emerald-300">
                  ${calc.machineOperatingCostPerLb.toFixed(3)}
                </div>
                <div className="text-[11px] text-slate-300">
                  ${calc.annualMachineOperatingCost.toLocaleString("en-US", { maximumFractionDigits: 0 })}/yr op. cost
                </div>
              </div>
            </div>

            <div className="mt-5 rounded-xl border border-sky-400/30 bg-sky-950/60 p-4">
              {calc.isMachineCheaper && calc.paybackMonths !== null ? (
                <>
                  <div className="text-xs font-bold uppercase tracking-wide text-emerald-300">
                    Verdict: Producing Ice Wins
                  </div>
                  <div className="mt-1 text-3xl font-extrabold text-white">
                    {calc.paybackMonths.toFixed(1)} operating months
                  </div>
                  <p className="mt-1 text-xs text-slate-200">
                    Estimated payback period to recover your ${machinePriceUsd.toLocaleString("en-US")} equipment investment, saving{" "}
                    <strong>
                      ${calc.annualSavings.toLocaleString("en-US", { maximumFractionDigits: 0 })}/year
                    </strong>{" "}
                    (${calc.monthlySavings.toFixed(0)}/active month).
                  </p>
                </>
              ) : (
                <>
                  <div className="text-xs font-bold uppercase tracking-wide text-amber-300">
                    Verdict: Bagged Ice Is Cheaper
                  </div>
                  <div className="mt-1 text-xl font-bold text-white">
                    Keep Buying Bagged Ice
                  </div>
                  <p className="mt-1 text-xs text-slate-200">
                    At {dailyLbs} lbs/day for {operatingMonths} months/year, filter and maintenance overhead outweighs bagged ice savings.
                  </p>
                </>
              )}
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 text-xs text-slate-300">
              <div className="rounded-lg bg-white/5 p-2.5">
                <div>3-Year Net ROI</div>
                <div className="mt-0.5 text-sm font-bold text-white">
                  {calc.threeYearNet >= 0 ? "+" : ""}$
                  {calc.threeYearNet.toLocaleString("en-US", { maximumFractionDigits: 0 })}
                </div>
              </div>
              <div className="rounded-lg bg-white/5 p-2.5">
                <div>5-Year Net ROI</div>
                <div className="mt-0.5 text-sm font-bold text-white">
                  {calc.fiveYearNet >= 0 ? "+" : ""}$
                  {calc.fiveYearNet.toLocaleString("en-US", { maximumFractionDigits: 0 })}
                </div>
              </div>
            </div>
          </div>

          <AmazonCard product={calc.recommendedProduct} compact />
        </div>
      </div>
    </section>
  );
}
