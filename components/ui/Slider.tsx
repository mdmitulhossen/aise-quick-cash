// File: components/ui/Slider.tsx (using @radix-ui)
import * as RadixSlider from '@radix-ui/react-slider';

export function Slider({ min, max, step, value, onValueChange }: { min: number; max: number; step: number; value: number[]; onValueChange: (v: number[]) => void }) {
    return (
        <RadixSlider.Root className="relative flex items-center select-none touch-none w-full h-5" min={min} max={max} step={step} value={value} onValueChange={onValueChange}>
            <RadixSlider.Track className="bg-gray-200 relative grow rounded-full h-1">
                <RadixSlider.Range className="absolute bg-blue-600 rounded-full h-full" />
            </RadixSlider.Track>
            <RadixSlider.Thumb className="block w-5 h-5 bg-white shadow rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </RadixSlider.Root>
    );
}