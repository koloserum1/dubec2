import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";

export interface InteractiveQuestion {
  type: "choice" | "slider" | "slider-calculator" | "slider-dual-calculator" | "text" | "number";
  question: string;
  options?: Array<{ label: string; value: string }>;
  min?: number;
  max?: number;
  step?: number;
  defaultValue?: number;
  placeholder?: string;
  // For slider-calculator
  calculationParams?: {
    monthlyAmount: number;
    annualRate: number;
  };
  // For slider-dual-calculator
  dualSliderParams?: {
    ageMin?: number;
    ageMax?: number;
    ageDefault?: number;
    amountMin?: number;
    amountMax?: number;
    amountDefault?: number;
    amountStep?: number;
    annualRate: number;
  };
}

interface InteractiveQuestionProps {
  question: InteractiveQuestion;
  onSubmit: (value: string | number) => void;
}

// Calculate compound interest
function calculateFutureValue(monthlyAmount: number, years: number, annualRate: number = 0.12): number {
  const monthlyRate = annualRate / 12;
  const months = years * 12;
  const futureValue = monthlyAmount * (((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate));
  return Math.round(futureValue);
}

export function InteractiveQuestion({ question, onSubmit }: InteractiveQuestionProps) {
  const [sliderValue, setSliderValue] = useState(question.defaultValue || question.min || 0);
  const [textValue, setTextValue] = useState("");
  
  // For dual slider calculator
  const [ageValue, setAgeValue] = useState(question.dualSliderParams?.ageDefault || 25);
  const [amountValue, setAmountValue] = useState(question.dualSliderParams?.amountDefault || 100);
  const [horizonValue, setHorizonValue] = useState(40);

  // Calculate live result for slider-calculator
  const liveResult = question.type === "slider-calculator" && question.calculationParams
    ? calculateFutureValue(
        question.calculationParams.monthlyAmount,
        sliderValue,
        question.calculationParams.annualRate
      )
    : null;

  // Calculate live result for dual slider calculator
  const dualLiveResult = question.type === "slider-dual-calculator" && question.dualSliderParams
    ? calculateFutureValue(
        amountValue,
        horizonValue,
        question.dualSliderParams.annualRate
      )
    : null;

  const handleSubmit = () => {
    if (question.type === "slider" || question.type === "slider-calculator" || question.type === "number") {
      onSubmit(sliderValue);
    } else if (question.type === "slider-dual-calculator") {
      onSubmit(`${ageValue}|${amountValue}|${horizonValue}`);
    } else {
      onSubmit(textValue);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="mt-4 p-4 bg-gradient-to-r from-[#230307]/10 to-[#3D0A0F]/10 border-2 border-[#230307]/30 rounded-xl"
    >
      <p className="text-sm font-semibold text-[#230307] mb-4">{question.question}</p>

      {question.type === "choice" && question.options && (
        <div className="space-y-2">
          {question.options.map((option, idx) => (
            <button
              key={idx}
              onClick={() => onSubmit(option.value)}
              className="w-full text-left px-4 py-3 bg-white border-2 border-[#230307]/20 rounded-lg hover:bg-[#230307] hover:text-white hover:border-[#230307] transition-all text-sm font-medium text-[#1a1a1a] active:scale-95"
            >
              {option.label}
            </button>
          ))}
        </div>
      )}

      {question.type === "slider" && (
        <div className="space-y-4">
          <div className="px-2">
            <Slider
              value={[sliderValue]}
              onValueChange={(vals) => setSliderValue(vals[0])}
              min={question.min || 0}
              max={question.max || 100}
              step={question.step || 1}
              className="w-full"
            />
          </div>
          <div className="flex items-center justify-between text-sm text-[#230307] font-semibold">
            <span>{question.min || 0}</span>
            <span className="text-lg">{sliderValue} {question.question.includes("rokov") ? "rokov" : ""}</span>
            <span>{question.max || 100}</span>
          </div>
          <Button
            onClick={handleSubmit}
            className="w-full bg-[#230307] text-white hover:bg-[#3D0A0F]"
          >
            Potvrdiť
          </Button>
        </div>
      )}

      {question.type === "slider-calculator" && (
        <div className="space-y-4">
          <div className="px-2">
            <Slider
              value={[sliderValue]}
              onValueChange={(vals) => setSliderValue(vals[0])}
              min={question.min || 0}
              max={question.max || 100}
              step={question.step || 1}
              className="w-full"
            />
          </div>
          <div className="flex items-center justify-between text-sm text-[#230307] font-semibold mb-3">
            <span>{question.min || 0} rokov</span>
            <span className="text-lg font-bold">{sliderValue} rokov</span>
            <span>{question.max || 100} rokov</span>
          </div>
          
          {/* Live calculation result */}
          {liveResult !== null && question.calculationParams && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              key={sliderValue}
              className="p-4 bg-gradient-to-br from-[#230307]/10 to-[#3D0A0F]/10 border-2 border-[#230307]/30 rounded-xl"
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-semibold text-[#230307] uppercase">Live výpočet</span>
              </div>
              <p className="text-sm text-[#1a1a1a] mb-2">
                Ak investuješ <span className="font-bold">{question.calculationParams.monthlyAmount} €</span> mesačne 
                po dobu <span className="font-bold">{sliderValue} rokov</span> pri 12% p.a.:
              </p>
              <div className="bg-white/90 px-4 py-3 rounded-lg border border-[#230307]/20">
                <p className="text-2xl font-bold text-[#230307]">
                  {liveResult.toLocaleString('sk-SK')} €
                </p>
              </div>
              <p className="text-xs text-[#666] mt-2 italic">
                Ilustračný výpočet na základe predpokladov z e-booku
              </p>
            </motion.div>
          )}
          
          <Button
            onClick={handleSubmit}
            className="w-full bg-[#230307] text-white hover:bg-[#3D0A0F]"
          >
            Potvrdiť a pokračovať
          </Button>
        </div>
      )}

      {question.type === "slider-dual-calculator" && question.dualSliderParams && (
        <div className="space-y-6">
          {/* Age Slider */}
          <div>
            <p className="text-sm font-semibold text-[#230307] mb-3">Koľko máš rokov?</p>
            <div className="px-2">
              <Slider
                value={[ageValue]}
                onValueChange={(vals) => setAgeValue(vals[0])}
                min={question.dualSliderParams.ageMin || 18}
                max={question.dualSliderParams.ageMax || 65}
                step={1}
                className="w-full"
              />
            </div>
            <div className="flex items-center justify-between text-sm text-[#230307] font-semibold mt-2">
              <span>{question.dualSliderParams.ageMin || 18} rokov</span>
              <span className="text-lg font-bold">{ageValue} rokov</span>
              <span>{question.dualSliderParams.ageMax || 65} rokov</span>
            </div>
          </div>

          {/* Monthly Amount Slider */}
          <div>
            <p className="text-sm font-semibold text-[#230307] mb-3">Koľko môžeš mesačne investovať?</p>
            <div className="px-2">
              <Slider
                value={[amountValue]}
                onValueChange={(vals) => setAmountValue(vals[0])}
                min={question.dualSliderParams.amountMin || 50}
                max={question.dualSliderParams.amountMax || 1000}
                step={question.dualSliderParams.amountStep || 10}
                className="w-full"
              />
            </div>
            <div className="flex items-center justify-between text-sm text-[#230307] font-semibold mt-2">
              <span>{question.dualSliderParams.amountMin || 50} €</span>
              <span className="text-lg font-bold">{amountValue} €</span>
              <span>{question.dualSliderParams.amountMax || 1000} €</span>
            </div>
          </div>

          {/* Investment Horizon Slider */}
          <div>
            <p className="text-sm font-semibold text-[#230307] mb-3">Investičný horizont (do dôchodku)</p>
            <div className="px-2">
              <Slider
                value={[horizonValue]}
                onValueChange={(vals) => setHorizonValue(vals[0])}
                min={5}
                max={65 - ageValue}
                step={1}
                className="w-full"
              />
            </div>
            <div className="flex items-center justify-between text-sm text-[#230307] font-semibold mt-2">
              <span>5 rokov</span>
              <span className="text-lg font-bold">{horizonValue} rokov</span>
              <span>{65 - ageValue} rokov</span>
            </div>
          </div>
          
          {/* Live calculation result */}
          {dualLiveResult !== null && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              key={`${ageValue}-${amountValue}-${horizonValue}`}
              className="p-5 bg-gradient-to-br from-[#230307]/10 to-[#3D0A0F]/10 border-2 border-[#230307]/30 rounded-xl"
            >
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xs font-semibold text-[#230307] uppercase">Live výpočet</span>
              </div>
              <p className="text-sm text-[#1a1a1a] mb-3">
                Ak máš <span className="font-bold">{ageValue} rokov</span> a investuješ 
                <span className="font-bold"> {amountValue} €</span> mesačne 
                po dobu <span className="font-bold">{horizonValue} rokov</span> pri 12% p.a.:
              </p>
              <div className="bg-white/90 px-4 py-4 rounded-lg border border-[#230307]/20">
                <p className="text-3xl font-bold text-[#230307]">
                  {dualLiveResult.toLocaleString('sk-SK')} €
                </p>
              </div>
              <p className="text-xs text-[#666] mt-3 italic">
                Ilustračný výpočet na základe predpokladov z e-booku (12% ročne)
              </p>
            </motion.div>
          )}
          
          <Button
            onClick={handleSubmit}
            className="w-full bg-[#230307] text-white hover:bg-[#3D0A0F] text-base py-3"
          >
            Potvrdiť a pokračovať
          </Button>
        </div>
      )}

      {question.type === "text" && (
        <div className="space-y-3">
          <Input
            value={textValue}
            onChange={(e) => setTextValue(e.target.value)}
            placeholder={question.placeholder}
            className="border-2 border-[#230307]/20 focus:border-[#230307]"
          />
          <Button
            onClick={handleSubmit}
            disabled={!textValue.trim()}
            className="w-full bg-[#230307] text-white hover:bg-[#3D0A0F] disabled:opacity-50"
          >
            Odoslať
          </Button>
        </div>
      )}

      {question.type === "number" && (
        <div className="space-y-3">
          <Input
            type="number"
            value={sliderValue}
            onChange={(e) => setSliderValue(Number(e.target.value))}
            min={question.min}
            max={question.max}
            step={question.step}
            placeholder={question.placeholder}
            className="border-2 border-[#230307]/20 focus:border-[#230307]"
          />
          <Button
            onClick={handleSubmit}
            className="w-full bg-[#230307] text-white hover:bg-[#3D0A0F]"
          >
            Potvrdiť
          </Button>
        </div>
      )}
    </motion.div>
  );
}

