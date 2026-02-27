
import React from "react";
import { Badge } from "@/components/ui/badge";

interface NutritionOverviewProps {
  nutrition: {
    calories?: number;
    protein?: number;
    carbs?: number;
    fat?: number;
    fiber?: number;
    sugar?: number;
    sodium?: number;
    foods?: string[];
    found: boolean;
  };
}

const NUTRITION_TARGETS = {
  calories: 2000,
  protein: 150,
  carbs: 250,
  fat: 65,
  fiber: 25,
  sugar: 50,
  sodium: 2300,
};

const NUTRITION_LABELS: Record<string, string> = {
  calories: "Calories",
  protein: "Protein",
  carbs: "Carbs",
  fat: "Fat",
  fiber: "Fiber",
  sugar: "Sugar",
  sodium: "Sodium",
};

const getUnit = (field: string) => {
  if (field === "calories") return "kcal";
  if (field === "sodium") return "g";
  return "g";
};

const NUTRIENTS_ORDER = [
  "calories",
  "protein",
  "carbs",
  "fat",
  "fiber",
  "sugar",
  "sodium"
];

const getIsLow = (value: number | undefined, target: number) => {
  if (typeof value !== "number") return false;
  // Consider "low" if less than 40% of target (for demo)
  return value < target * 0.4;
};

export default function NutritionOverview({ nutrition }: NutritionOverviewProps) {
  return (
    <div className="w-full bg-white rounded-xl shadow px-6 py-6 mb-2 border">
      <div className="flex items-center gap-2 mb-2">
        <span className="text-green-600 text-xl">🎯</span>
        <span className="text-lg font-bold">Daily Nutrition Overview</span>
      </div>
      <div className="text-muted-foreground text-sm mb-4">Track your progress toward daily nutrition goals</div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3">
        {NUTRIENTS_ORDER.map((field) => {
          // Only show if we have data for this nutrient
          const rawValue = nutrition[field as keyof typeof nutrition];
          // Always show Calories/Protein/Carbs/Fat; fiber/sugar/sodium only if defined
          if (
            rawValue === undefined &&
            !["calories", "protein", "carbs", "fat"].includes(field)
          ) return null;

          // Only operate on numbers for calculation
          const value = typeof rawValue === "number" ? rawValue : undefined;
          const displayValue = typeof rawValue === "number" ? rawValue : 0;
          const target = NUTRITION_TARGETS[field as keyof typeof NUTRITION_TARGETS];
          const isLow = getIsLow(value, target);
          const percent = Math.min(100, value !== undefined ? (value / target) * 100 : 0);

          return (
            <div className="py-2" key={field}>
              <div className="flex items-center gap-1 mb-1">
                <span className="font-semibold">{NUTRITION_LABELS[field]}</span>
                {isLow && (
                  <Badge className="bg-blue-100 text-blue-600 font-medium px-2 py-0.5 text-xs" variant="secondary">low</Badge>
                )}
                <span className="ml-auto text-xs text-muted-foreground">
                  {target} {getUnit(field)}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-semibold tabular-nums">{displayValue}</span>
                <div className="h-2 flex-1 bg-slate-100 rounded">
                  <div
                    className="h-2 rounded bg-slate-900 transition-all"
                    style={{
                      width: `${percent}%`,
                      minWidth: percent > 0 ? "12px" : "0px"
                    }}
                  />
                </div>
                <span className="text-xs text-muted-foreground ml-1">{getUnit(field)}</span>
              </div>
            </div>
          );
        })}
      </div>
      {nutrition.foods && (
        <div className="text-xs text-muted-foreground mt-4">
          Based on: {nutrition.foods.join(', ')}
        </div>
      )}
    </div>
  );
}
