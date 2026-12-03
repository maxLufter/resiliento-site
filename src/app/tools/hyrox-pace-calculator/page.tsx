import { ToolPage, toolMetadata } from '@/components/ToolPage';
import HyroxPaceCalculator from './Calculator';

export const metadata = toolMetadata('hyrox-pace-calculator');

export default function Page() {
  return <ToolPage slug="hyrox-pace-calculator"><HyroxPaceCalculator /></ToolPage>;
}
