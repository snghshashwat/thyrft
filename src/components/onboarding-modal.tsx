"use client";

import { useMemo, useState } from "react";

import { FilterChips } from "@/components/filter-chips";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { useAppState } from "@/hooks/use-app-state";
import { OCCASION_OPTIONS, STYLE_OPTIONS } from "@/lib/mock-data";
import { Occasion, Style } from "@/lib/types";

const STEP_TITLES = ["Occasions", "Styles", "Wardrobe"];

export function OnboardingModal() {
  const {
    onboardingComplete,
    completeOnboarding,
    savePreferences,
    preferences,
  } = useAppState();
  const [step, setStep] = useState(0);
  const [occasions, setOccasions] = useState<Occasion[]>(preferences.occasions);
  const [styles, setStyles] = useState<Style[]>(preferences.styles);
  const [wardrobeText, setWardrobeText] = useState("");

  const canContinue = useMemo(() => {
    if (step === 0) return occasions.length > 0;
    if (step === 1) return styles.length > 0;
    return true;
  }, [step, occasions, styles]);

  const toggleOption = <T extends string>(
    array: T[],
    setFn: (value: T[]) => void,
    value: T,
  ) => {
    setFn(
      array.includes(value)
        ? array.filter((item) => item !== value)
        : [...array, value],
    );
  };

  const complete = () => {
    savePreferences({ occasions, styles });
    completeOnboarding();
  };

  return (
    <Dialog open={!onboardingComplete}>
      <DialogContent className="border-neutral-200 bg-[#f7f3ed] sm:max-w-xl">
        <DialogHeader>
          <DialogTitle className="font-serif text-3xl text-neutral-900">
            Personalize Your Edit
          </DialogTitle>
          <DialogDescription>
            Step {step + 1} of 3: {STEP_TITLES[step]}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-2">
          {step === 0 ? (
            <FilterChips
              label="Select occasions"
              options={OCCASION_OPTIONS}
              selected={occasions}
              onToggle={(option) =>
                toggleOption(occasions, setOccasions, option as Occasion)
              }
            />
          ) : null}

          {step === 1 ? (
            <FilterChips
              label="Select styles"
              options={STYLE_OPTIONS}
              selected={styles}
              onToggle={(option) =>
                toggleOption(styles, setStyles, option as Style)
              }
            />
          ) : null}

          {step === 2 ? (
            <div className="space-y-4">
              <p className="text-sm text-neutral-600">
                Add key wardrobe pieces to improve suggestions. This is a mock
                upload area.
              </p>
              <Input type="file" className="bg-white" />
              <Input
                value={wardrobeText}
                onChange={(event) => setWardrobeText(event.target.value)}
                placeholder="e.g. White shirt, black loafers, leather jacket"
                className="bg-white"
              />
            </div>
          ) : null}

          <div className="flex items-center justify-between">
            <Button
              variant="ghost"
              disabled={step === 0}
              onClick={() => setStep((prev) => Math.max(0, prev - 1))}
            >
              Back
            </Button>

            {step < 2 ? (
              <Button
                disabled={!canContinue}
                onClick={() => setStep((prev) => prev + 1)}
              >
                Continue
              </Button>
            ) : (
              <Button onClick={complete}>Finish</Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
