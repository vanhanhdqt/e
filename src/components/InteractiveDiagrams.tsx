import { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  RotateCcw,
} from 'lucide-react';

interface DiagramProps {
  diagramId: 'homeostasis' | 'circulation' | 'immunity' | 'digestion' | 'sleep';
  caption: string;
}

export function InteractiveDiagram({ diagramId, caption }: DiagramProps) {
  return (
    <div className="print-avoid-break my-8 overflow-hidden rounded-lg border border-[#DCE3E8] bg-[#FFFFFF] dark:border-[#24303C] dark:bg-[#121A23]">
      <div className="p-4 sm:p-6">
        {diagramId === 'homeostasis' && <HomeostasisSimulator />}
        {diagramId === 'circulation' && <CirculationStepper />}
        {diagramId === 'immunity' && <ImmuneComparison />}
        {diagramId === 'digestion' && <DigestionExplorer />}
        {diagramId === 'sleep' && <SleepCycleChart />}
      </div>
      <div className="border-t border-[#E6ECF0] bg-[#F7F9FB] px-4 py-2.5 text-xs text-[#64748B] italic sm:px-6 dark:border-[#202B36] dark:bg-[#0F161E] dark:text-[#94A3B8]">
        {caption}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 1. Homeostasis Negative Feedback Simulator (Chapter 1)                     */
/* -------------------------------------------------------------------------- */
type HomeoMode = 'temp' | 'glucose';
type HomeoState = 'high' | 'normal' | 'low';

function HomeostasisSimulator() {
  const [mode, setMode] = useState<HomeoMode>('temp');
  const [state, setState] = useState<HomeoState>('normal');

  const scenarios = {
    temp: {
      unit: '°C',
      normalLabel: '36.8°C · Ổn định',
      highLabel: '38.2°C · Nóng',
      lowLabel: '35.4°C · Lạnh',
      details: {
        high: {
          status: 'Trạng thái: Lệch tăng',
          sensor: 'Thụ thể nhiệt ở da và vùng dưới đồi ghi nhận thân nhiệt tăng.',
          effector: 'Tuyến mồ hôi tăng tiết để bay hơi làm mát; mạch máu dưới da giãn rộng để tỏa nhiệt.',
          result: 'Đưa thân nhiệt giảm trở về vùng điều chỉnh.',
          color: '#B45309',
        },
        normal: {
          status: 'Trạng thái: Cân bằng động',
          sensor: 'Vùng dưới đồi tiếp tục theo dõi liên tục tín hiệu nhiệt độ.',
          effector: 'Tốc độ sinh nhiệt và thải nhiệt cân đối ở mức nền.',
          result: 'Duy trì môi trường ổn định cho hoạt động enzyme và tế bào.',
          color: '#1B4965',
        },
        low: {
          status: 'Trạng thái: Lệch giảm',
          sensor: 'Cảm biến lạnh kích hoạt tín hiệu điều chỉnh tại vùng dưới đồi.',
          effector: 'Mạch máu da co lại để giữ nhiệt; cơ xương có thể run để sinh thêm nhiệt.',
          result: 'Đưa thân nhiệt tăng trở về vùng điều chỉnh.',
          color: '#0369A1',
        },
      },
    },
    glucose: {
      unit: 'mg/dL',
      normalLabel: 'Bình thường · Ổn định',
      highLabel: 'Sau ăn · Tăng cao',
      lowLabel: 'Khi đói · Hạ thấp',
      details: {
        high: {
          status: 'Trạng thái: Lệch tăng',
          sensor: 'Tuyến tụy nhận biết nồng độ glucose máu tăng sau bữa ăn.',
          effector: 'Tăng tiết hormone insulin giúp tế bào nhận glucose và dự trữ bớt năng lượng.',
          result: 'Glucose máu giảm dần về vùng cân bằng.',
          color: '#B45309',
        },
        normal: {
          status: 'Trạng thái: Cân bằng động',
          sensor: 'Insulin và glucagon được điều phối ở mức nền tinh tế.',
          effector: 'Não và các mô nhận nguồn cung glucose ổn định.',
          result: 'Bảo đảm cung cấp năng lượng ATP liên tục.',
          color: '#1B4965',
        },
        low: {
          status: 'Trạng thái: Lệch giảm',
          sensor: 'Tuyến tụy nhận biết glucose máu hạ khi nhịn ăn hoặc vận động dài.',
          effector: 'Tăng tiết glucagon thúc đẩy giải phóng glucose từ kho dự trữ tại gan.',
          result: 'Glucose máu tăng trở lại vùng điều chỉnh.',
          color: '#0369A1',
        },
      },
    },
  };

  const current = scenarios[mode];
  const info = current.details[state];

  return (
    <div>
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
            Mô phỏng tương tác
          </p>
          <h4 className="font-serif-editorial text-lg font-semibold text-[#0F172A] dark:text-[#E6EDF3]">
            Vòng phản hồi âm (Negative Feedback)
          </h4>
        </div>
        <div className="inline-flex rounded-md border border-[#DCE3E8] bg-[#F4F6F8] p-1 dark:border-[#24303C] dark:bg-[#0D131A]">
          <button
            type="button"
            onClick={() => {
              setMode('temp');
              setState('normal');
            }}
            className={`cursor-pointer rounded px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
              mode === 'temp'
                ? 'bg-white text-[#1B4965] shadow-xs dark:bg-[#1B2836] dark:text-[#7CC0E3]'
                : 'text-[#475569] hover:text-[#0F172A] dark:text-[#94A3B8]'
            }`}
          >
            Thân nhiệt
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('glucose');
              setState('normal');
            }}
            className={`cursor-pointer rounded px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
              mode === 'glucose'
                ? 'bg-white text-[#1B4965] shadow-xs dark:bg-[#1B2836] dark:text-[#7CC0E3]'
                : 'text-[#475569] hover:text-[#0F172A] dark:text-[#94A3B8]'
            }`}
          >
            Đường huyết
          </button>
        </div>
      </div>

      {/* State selector */}
      <div className="mb-5 flex flex-wrap items-center gap-2">
        <span className="mr-1 text-xs font-medium text-[#475569] dark:text-[#94A3B8]">
          Chọn trạng thái:
        </span>
        {(
          [
            { key: 'low', label: current.lowLabel },
            { key: 'normal', label: current.normalLabel },
            { key: 'high', label: current.highLabel },
          ] as Array<{ key: HomeoState; label: string }>
        ).map((btn) => (
          <button
            key={btn.key}
            type="button"
            onClick={() => setState(btn.key)}
            className={`cursor-pointer rounded-md border px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
              state === btn.key
                ? 'border-[#1B4965] bg-[#1B4965] text-white dark:border-[#7CC0E3] dark:bg-[#7CC0E3] dark:text-[#0D131A]'
                : 'border-[#DCE3E8] bg-white text-[#334155] hover:border-[#94A3B8] dark:border-[#24303C] dark:bg-[#17212B] dark:text-[#CBD5E1]'
            }`}
          >
            {btn.label}
          </button>
        ))}
      </div>

      {/* Feedback loop SVG */}
      <div className="grid gap-4 lg:grid-cols-5 lg:items-center">
        <div className="lg:col-span-3">
          <svg
            viewBox="0 0 540 170"
            className="w-full"
            role="img"
            aria-label="Sơ đồ vòng phản hồi âm"
          >
            <defs>
              <marker
                id="arrow-homeo"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill={info.color} />
              </marker>
            </defs>

            {/* Box 1: Stimulus / Sensor */}
            <rect
              x="12"
              y="40"
              width="148"
              height="74"
              rx="8"
              className="fill-[#F7F9FB] stroke-[#CBD5E1] dark:fill-[#17212B] dark:stroke-[#334155]"
              strokeWidth="1.5"
            />
            <text
              x="86"
              y="68"
              textAnchor="middle"
              className="fill-[#64748B] text-[10px] font-medium dark:fill-[#94A3B8]"
            >
              1. CẢM BIẾN
            </text>
            <text
              x="86"
              y="90"
              textAnchor="middle"
              className="fill-[#0F172A] text-[12px] font-semibold dark:fill-[#E6EDF3]"
            >
              {mode === 'temp' ? 'Da & Vùng dưới đồi' : 'Tuyến tụy'}
            </text>

            {/* Arrow 1 -> 2 */}
            <line
              x1="160"
              y1="77"
              x2="194"
              y2="77"
              stroke={info.color}
              strokeWidth="2"
              markerEnd="url(#arrow-homeo)"
            />

            {/* Box 2: Effector */}
            <rect
              x="198"
              y="40"
              width="148"
              height="74"
              rx="8"
              className="fill-[#F7F9FB] stroke-[#CBD5E1] dark:fill-[#17212B] dark:stroke-[#334155]"
              strokeWidth="1.5"
            />
            <text
              x="272"
              y="68"
              textAnchor="middle"
              className="fill-[#64748B] text-[10px] font-medium dark:fill-[#94A3B8]"
            >
              2. CƠ QUAN ĐÁP ỨNG
            </text>
            <text
              x="272"
              y="90"
              textAnchor="middle"
              className="fill-[#0F172A] text-[12px] font-semibold dark:fill-[#E6EDF3]"
            >
              {mode === 'temp'
                ? state === 'high'
                  ? 'Mồ hôi & giãn mạch'
                  : state === 'low'
                    ? 'Co mạch & run cơ'
                    : 'Giữ mức nền'
                : state === 'high'
                  ? 'Tiết insulin'
                  : state === 'low'
                    ? 'Tiết glucagon'
                    : 'Cân bằng nền'}
            </text>

            {/* Arrow 2 -> 3 */}
            <line
              x1="346"
              y1="77"
              x2="380"
              y2="77"
              stroke={info.color}
              strokeWidth="2"
              markerEnd="url(#arrow-homeo)"
            />

            {/* Box 3: Result */}
            <rect
              x="384"
              y="40"
              width="144"
              height="74"
              rx="8"
              fill={state === 'normal' ? '#EEF3F6' : '#FEF3C7'}
              fillOpacity="0.45"
              stroke={info.color}
              strokeWidth="1.5"
            />
            <text
              x="456"
              y="68"
              textAnchor="middle"
              className="fill-[#475569] text-[10px] font-medium dark:fill-[#CBD5E1]"
            >
              3. KẾT QUẢ
            </text>
            <text
              x="456"
              y="90"
              textAnchor="middle"
              className="fill-[#0F172A] text-[12px] font-semibold dark:fill-[#FFFFFF]"
            >
              {state === 'high'
                ? 'Kéo giảm về chuẩn'
                : state === 'low'
                  ? 'Nâng lên về chuẩn'
                  : 'Ổn định nội môi'}
            </text>

            {/* Return feedback arc */}
            <path
              d="M 456 114 L 456 146 L 86 146 L 86 118"
              fill="none"
              stroke={info.color}
              strokeWidth="1.5"
              strokeDasharray="5 4"
              markerEnd="url(#arrow-homeo)"
            />
            <text
              x="272"
              y="141"
              textAnchor="middle"
              className="fill-[#64748B] text-[10px] font-medium dark:fill-[#94A3B8]"
            >
              Tín hiệu phản hồi âm chống lại độ lệch
            </text>
          </svg>
        </div>

        <div className="space-y-2.5 rounded-md border border-[#E6ECF0] bg-[#F7F9FB] p-4 text-xs leading-relaxed text-[#334155] lg:col-span-2 dark:border-[#202B36] dark:bg-[#0F161E] dark:text-[#CBD5E1]">
          <p className="font-semibold text-[#0F172A] dark:text-[#E6EDF3]">
            {info.status}
          </p>
          <p>
            <strong className="font-semibold text-[#0F172A] dark:text-[#E6EDF3]">Ghi nhận:</strong>{' '}
            {info.sensor}
          </p>
          <p>
            <strong className="font-semibold text-[#0F172A] dark:text-[#E6EDF3]">Phản ứng:</strong>{' '}
            {info.effector}
          </p>
          <p>
            <strong className="font-semibold text-[#0F172A] dark:text-[#E6EDF3]">Mục tiêu:</strong>{' '}
            {info.result}
          </p>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Circulation 4-Step Interactive Stepper (Chapter 7)                      */
/* -------------------------------------------------------------------------- */
const CIRCULATION_STEPS = [
  {
    id: 0,
    title: '1. Máu trở về tim phải',
    oxygen: 'Nghèo oxy',
    detail:
      'Máu đã cung cấp oxy cho các mô từ toàn cơ thể quay trở về tâm nhĩ phải rồi xuống tâm thất phải qua hệ tĩnh mạch.',
    nodeLabel: 'Cơ thể → Tim phải',
  },
  {
    id: 1,
    title: '2. Bơm máu lên phổi',
    oxygen: 'Trao đổi khí',
    detail:
      'Tâm thất phải co bóp bơm máu đến mạng mao mạch bao quanh phế nang tại phổi để thải CO₂ và tiếp nhận O₂ mới.',
    nodeLabel: 'Tim phải → Phổi',
  },
  {
    id: 2,
    title: '3. Máu giàu oxy về tim trái',
    oxygen: 'Giàu oxy',
    detail:
      'Máu giàu oxy rời phổi theo tĩnh mạch phổi chảy vào tâm nhĩ trái rồi xuống buồng bơm chính là tâm thất trái.',
    nodeLabel: 'Phổi → Tim trái',
  },
  {
    id: 3,
    title: '4. Bơm máu nuôi toàn thân',
    oxygen: 'Cấp năng lượng',
    detail:
      'Tâm thất trái đẩy máu qua động mạch chủ, tiểu động mạch và tới mạng mao mạch thành mỏng để trao đổi chất với mọi tế bào.',
    nodeLabel: 'Tim trái → Cơ thể',
  },
];

function CirculationStepper() {
  const [step, setStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setStep((prev) => (prev + 1) % 4);
    }, 2200);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const currentStep = CIRCULATION_STEPS[step];

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
            Mô phỏng chu trình
          </p>
          <h4 className="font-serif-editorial text-lg font-semibold text-[#0F172A] dark:text-[#E6EDF3]">
            Đường đi của máu qua tim và phổi
          </h4>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Bước trước"
            onClick={() => {
              setIsPlaying(false);
              setStep((s) => (s + 3) % 4);
            }}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-[#DCE3E8] text-[#334155] hover:bg-[#F4F6F8] dark:border-[#24303C] dark:text-[#CBD5E1] dark:hover:bg-[#17212B]"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-md bg-[#1B4965] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#143A52] dark:bg-[#7CC0E3] dark:text-[#0D131A]"
          >
            {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            {isPlaying ? 'Tạm dừng' : `Tự chạy (${step + 1}/4)`}
          </button>
          <button
            type="button"
            aria-label="Bước tiếp"
            onClick={() => {
              setIsPlaying(false);
              setStep((s) => (s + 1) % 4);
            }}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-[#DCE3E8] text-[#334155] hover:bg-[#F4F6F8] dark:border-[#24303C] dark:text-[#CBD5E1] dark:hover:bg-[#17212B]"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Đặt lại bước 1"
            onClick={() => {
              setIsPlaying(false);
              setStep(0);
            }}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-[#DCE3E8] text-[#334155] hover:bg-[#F4F6F8] dark:border-[#24303C] dark:text-[#CBD5E1] dark:hover:bg-[#17212B]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Interactive step diagram */}
      <svg
        viewBox="0 0 600 185"
        className="mb-4 w-full"
        role="img"
        aria-label="Sơ đồ 4 bước chu trình tuần hoàn máu"
      >
        {/* Connecting loop lines */}
        <path
          d="M 105 92 L 195 92"
          stroke={step === 0 ? '#1B4965' : '#CBD5E1'}
          strokeWidth={step === 0 ? 4 : 2}
          fill="none"
        />
        <path
          d="M 270 60 L 300 32 L 330 60"
          stroke={step === 1 ? '#0369A1' : '#CBD5E1'}
          strokeWidth={step === 1 ? 4 : 2}
          fill="none"
        />
        <path
          d="M 330 124 L 300 152 L 270 124"
          stroke={step === 2 ? '#9E3A3F' : '#CBD5E1'}
          strokeWidth={step === 2 ? 4 : 2}
          fill="none"
        />
        <path
          d="M 405 92 L 495 92"
          stroke={step === 3 ? '#9E3A3F' : '#CBD5E1'}
          strokeWidth={step === 3 ? 4 : 2}
          fill="none"
        />

        {/* Nodes */}
        {[
          { x: 18, y: 58, w: 92, label: 'Cơ thể', sub: 'Mô & cơ quan', idx: 0 },
          { x: 188, y: 58, w: 96, label: 'Tim phải', sub: 'Nhĩ & thất phải', idx: 0 },
          { x: 252, y: 8, w: 96, label: 'Phổi', sub: 'Trao đổi O₂/CO₂', idx: 1 },
          { x: 316, y: 58, w: 96, label: 'Tim trái', sub: 'Nhĩ & thất trái', idx: 2 },
          { x: 490, y: 58, w: 92, label: 'Mao mạch', sub: 'Cấp oxy', idx: 3 },
        ].map((node, i) => {
          const isLit =
            (step === 0 && (i === 0 || i === 1)) ||
            (step === 1 && (i === 1 || i === 2)) ||
            (step === 2 && (i === 2 || i === 3)) ||
            (step === 3 && (i === 3 || i === 4));
          const accentStroke = i >= 3 ? '#9E3A3F' : '#1B4965';
          return (
            <g
              key={node.label}
              onClick={() => setStep(node.idx)}
              className="cursor-pointer"
            >
              <rect
                x={node.x}
                y={node.y}
                width={node.w}
                height="62"
                rx="8"
                stroke={isLit ? accentStroke : '#CBD5E1'}
                strokeWidth={isLit ? 2.2 : 1.2}
                className={
                  isLit
                    ? 'fill-[#EEF3F6] dark:fill-[#1D2B38]'
                    : 'fill-[#F7F9FB] dark:fill-[#121A23]'
                }
              />
              <text
                x={node.x + node.w / 2}
                y={node.y + 28}
                textAnchor="middle"
                className="fill-[#0F172A] text-[12px] font-semibold dark:fill-[#E6EDF3]"
              >
                {node.label}
              </text>
              <text
                x={node.x + node.w / 2}
                y={node.y + 45}
                textAnchor="middle"
                className="fill-[#64748B] text-[10px] dark:fill-[#94A3B8]"
              >
                {node.sub}
              </text>
            </g>
          );
        })}

        <text
          x="300"
          y="174"
          textAnchor="middle"
          className="fill-[#64748B] text-[11px] font-medium dark:fill-[#94A3B8]"
        >
          Chiều chuẩn: Cơ thể → Tim phải → Phổi → Tim trái → Cơ thể
        </text>
      </svg>

      {/* Step tabs */}
      <div className="mb-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {CIRCULATION_STEPS.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setStep(s.id)}
            className={`cursor-pointer rounded-md border px-2.5 py-2 text-left text-xs transition-colors ${
              step === s.id
                ? 'border-[#1B4965] bg-[#EEF3F6] font-semibold text-[#1B4965] dark:border-[#7CC0E3] dark:bg-[#1B2836] dark:text-[#7CC0E3]'
                : 'border-[#E6ECF0] bg-white text-[#475569] hover:border-[#CBD5E1] dark:border-[#202B36] dark:bg-[#17212B] dark:text-[#94A3B8]'
            }`}
          >
            <div className="truncate">{s.nodeLabel}</div>
          </button>
        ))}
      </div>

      <div className="rounded-md border border-[#E6ECF0] bg-[#F7F9FB] p-4 text-sm leading-relaxed text-[#334155] dark:border-[#202B36] dark:bg-[#0F161E] dark:text-[#CBD5E1]">
        <div className="mb-1 flex items-center gap-2 text-xs text-[#64748B] dark:text-[#94A3B8]">
          <span className="font-semibold text-[#0F172A] dark:text-[#E6EDF3]">
            {currentStep.title}
          </span>
          <span aria-hidden="true">·</span>
          <span>{currentStep.oxygen}</span>
        </div>
        <p>{currentStep.detail}</p>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Innate vs. Adaptive Immunity Explorer (Chapter 11)                      */
/* -------------------------------------------------------------------------- */
function ImmuneComparison() {
  const [selected, setSelected] = useState<'both' | 'innate' | 'adaptive' | 'vaccine'>('both');

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
            So sánh trực quan
          </p>
          <h4 className="font-serif-editorial text-lg font-semibold text-[#0F172A] dark:text-[#E6EDF3]">
            Miễn dịch bẩm sinh và Miễn dịch thích ứng
          </h4>
        </div>
        <div className="inline-flex flex-wrap rounded-md border border-[#DCE3E8] bg-[#F4F6F8] p-1 dark:border-[#24303C] dark:bg-[#0D131A]">
          {[
            { id: 'both', label: 'So sánh' },
            { id: 'innate', label: 'Bẩm sinh' },
            { id: 'adaptive', label: 'Thích ứng' },
            { id: 'vaccine', label: 'Nguyên lý vaccine' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setSelected(t.id as typeof selected)}
              className={`cursor-pointer rounded px-2.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                selected === t.id
                  ? 'bg-white text-[#1B4965] shadow-xs dark:bg-[#1B2836] dark:text-[#7CC0E3]'
                  : 'text-[#475569] hover:text-[#0F172A] dark:text-[#94A3B8]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {selected === 'vaccine' ? (
        <div className="grid gap-3 sm:grid-cols-3">
          {[
            {
              step: 'Bước 1 · Làm quen',
              desc: 'Vaccine đưa tác nhân đã bất hoạt hoặc thành phần kháng nguyên an toàn vào cơ thể.',
            },
            {
              step: 'Bước 2 · Huấn luyện',
              desc: 'Tế bào B tạo kháng thể và tế bào T phối hợp học cách nhận diện mục tiêu đặc hiệu.',
            },
            {
              step: 'Bước 3 · Trí nhớ miễn dịch',
              desc: 'Khi gặp lại mầm bệnh thực tế, cơ thể phản ứng nhanh và hiệu quả hơn mà không phải trải qua bệnh nặng.',
            },
          ].map((item) => (
            <div
              key={item.step}
              className="rounded-md border border-[#DCE3E8] bg-[#F7F9FB] p-4 dark:border-[#24303C] dark:bg-[#0F161E]"
            >
              <p className="mb-1.5 text-xs font-semibold text-[#1B4965] dark:text-[#7CC0E3]">
                {item.step}
              </p>
              <p className="text-xs leading-relaxed text-[#334155] dark:text-[#CBD5E1]">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {(selected === 'both' || selected === 'innate') && (
            <div
              className={`rounded-md border border-[#DCE3E8] bg-[#F7F9FB] p-4 dark:border-[#24303C] dark:bg-[#0F161E] ${
                selected === 'innate' ? 'md:col-span-2' : ''
              }`}
            >
              <p className="mb-1 text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
                Tuyến phản ứng nhanh
              </p>
              <h5 className="font-serif-editorial mb-3 text-base font-semibold text-[#0F172A] dark:text-[#E6EDF3]">
                Miễn dịch bẩm sinh
              </h5>
              <ul className="space-y-1.5 text-xs leading-relaxed text-[#334155] dark:text-[#CBD5E1]">
                <li>• Phản ứng tức thì khi tác nhân xâm nhập.</li>
                <li>• Thành phần: hàng rào da – niêm mạc, thực bào, tế bào NK, bổ thể, tín hiệu viêm.</li>
                <li>• Không đặc hiệu theo từng mầm bệnh và không tạo trí nhớ dài hạn.</li>
              </ul>
            </div>
          )}

          {(selected === 'both' || selected === 'adaptive') && (
            <div
              className={`rounded-md border border-[#DCE3E8] bg-[#EEF3F6]/70 p-4 dark:border-[#2A3B4C] dark:bg-[#172330] ${
                selected === 'adaptive' ? 'md:col-span-2' : ''
              }`}
            >
              <p className="mb-1 text-xs font-medium text-[#1B4965] dark:text-[#7CC0E3]">
                Đặc hiệu & có trí nhớ
              </p>
              <h5 className="font-serif-editorial mb-3 text-base font-semibold text-[#0F172A] dark:text-[#E6EDF3]">
                Miễn dịch thích ứng
              </h5>
              <ul className="space-y-1.5 text-xs leading-relaxed text-[#334155] dark:text-[#CBD5E1]">
                <li>• Cần thời gian kích hoạt nhưng nhắm mục tiêu rất chính xác.</li>
                <li>• Thành phần: tế bào B (tạo kháng thể) và tế bào T (điều phối, diệt tế bào nhiễm).</li>
                <li>• Tạo trí nhớ miễn dịch giúp phản ứng nhanh ở lần tái nhiễm sau.</li>
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. Digestive 6-Station Pathway Explorer (Chapter 13)                       */
/* -------------------------------------------------------------------------- */
const DIGESTION_STATIONS = [
  {
    id: 0,
    name: 'Miệng',
    role: 'Tiêu hóa cơ học & khởi đầu hóa học',
    detail: 'Răng nghiền nhỏ thức ăn; nước bọt làm ẩm và bắt đầu phân giải một số thành phần.',
    focus: 'Tạo viên thức ăn dễ nuốt.',
  },
  {
    id: 1,
    name: 'Thực quản',
    role: 'Vận chuyển chủ động',
    detail: 'Đẩy viên thức ăn đi xuống dạ dày bằng các làn sóng co bóp nhu động nhịp nhàng.',
    focus: 'Ngăn thức ăn đi nhầm vào đường thở nhờ phối hợp nắp thanh quản.',
  },
  {
    id: 2,
    name: 'Dạ dày',
    role: 'Nhào trộn & xử lý acid',
    detail: 'Dự trữ tạm thời, nhào trộn thức ăn với acid và enzyme để tạo hỗn hợp bán lỏng.',
    focus: 'Không phải nơi hấp thu phần lớn dưỡng chất.',
  },
  {
    id: 3,
    name: 'Ruột non',
    role: 'Tiêu hóa & hấp thu chủ yếu',
    detail: 'Nếp gấp, nhung mao và vi nhung mao mở rộng diện tích bề mặt cực lớn cho hệ vận chuyển chuyên hóa.',
    focus: 'Hấp thu phần lớn carbohydrate, protein, lipid, vitamin và khoáng.',
  },
  {
    id: 4,
    name: 'Ruột già',
    role: 'Thu hồi nước & hệ vi sinh',
    detail: 'Hấp thu nước, điện giải và là nơi cư trú đông đảo của vi sinh vật lên men chất xơ.',
    focus: 'Tạo acid béo chuỗi ngắn và cô đặc chất cặn.',
  },
  {
    id: 5,
    name: 'Trực tràng & hậu môn',
    role: 'Lưu trữ & thải bỏ',
    detail: 'Lưu giữ tạm thời phần không tiêu hóa được và bài xuất phân ra ngoài có kiểm soát.',
    focus: 'Hoàn tất chu trình tiêu hóa.',
  },
];

function DigestionExplorer() {
  const [active, setActive] = useState(3); // Highlight small intestine by default
  const station = DIGESTION_STATIONS[active];

  return (
    <div>
      <div className="mb-4">
        <p className="text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
          Bản đồ tương tác
        </p>
        <h4 className="font-serif-editorial text-lg font-semibold text-[#0F172A] dark:text-[#E6EDF3]">
          Hành trình 6 chặng của thức ăn
        </h4>
      </div>

      <div className="mb-4 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
        {DIGESTION_STATIONS.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setActive(s.id)}
            className={`cursor-pointer rounded-md border px-3 py-2.5 text-left transition-colors ${
              active === s.id
                ? 'border-[#1B4965] bg-[#1B4965] text-white dark:border-[#7CC0E3] dark:bg-[#7CC0E3] dark:text-[#0D131A]'
                : 'border-[#DCE3E8] bg-[#F7F9FB] text-[#334155] hover:border-[#94A3B8] dark:border-[#24303C] dark:bg-[#0F161E] dark:text-[#CBD5E1]'
            }`}
          >
            <div className="font-mono-tabular text-[11px] opacity-80">
              0{s.id + 1}
            </div>
            <div className="mt-0.5 text-xs font-semibold truncate">{s.name}</div>
          </button>
        ))}
      </div>

      <div className="rounded-md border border-[#E6ECF0] bg-[#F7F9FB] p-4 dark:border-[#202B36] dark:bg-[#0F161E]">
        <div className="mb-1 flex flex-wrap items-center gap-2 text-xs text-[#64748B] dark:text-[#94A3B8]">
          <span className="font-semibold text-[#0F172A] dark:text-[#E6EDF3]">
            Chặng {station.id + 1}: {station.name}
          </span>
          <span aria-hidden="true">·</span>
          <span>{station.role}</span>
        </div>
        <p className="text-sm leading-relaxed text-[#334155] dark:text-[#CBD5E1]">
          {station.detail}
        </p>
        <p className="mt-2 text-xs font-medium text-[#1B4965] dark:text-[#7CC0E3]">
          Điểm cốt lõi: {station.focus}
        </p>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 5. Sleep Architecture NREM / REM Cycle Explorer (Chapter 15)               */
/* -------------------------------------------------------------------------- */
const SLEEP_PHASES = [
  {
    id: 'nrem',
    label: 'NREM (Ngủ sâu & phục hồi)',
    desc: 'Chiếm phần lớn nửa đầu đêm. Tham gia phục hồi thể chất, điều hòa sinh học và củng cố một phần trí nhớ.',
  },
  {
    id: 'rem',
    label: 'REM (Ngủ mơ & xử lý cảm xúc)',
    desc: 'Tăng dần thời lượng về gần sáng. Gắn liền với điều hòa cảm xúc, học tập và tổ chức mạng lưới thần kinh.',
  },
];

function SleepCycleChart() {
  const [focus, setFocus] = useState<'all' | 'nrem' | 'rem'>('all');

  // Representative 5-cycle ~7.5-8h hypnogram path (0=Wake top, 100=Deep NREM bottom)
  const points =
    '20,25 45,25 55,45 70,88 115,88 125,52 135,34 150,34 162,55 180,82 215,82 230,48 240,34 265,34 280,55 295,70 325,70 338,48 350,34 385,34 398,55 415,62 435,62 448,46 460,34 500,34 515,48 530,25 560,25';

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
            Biểu đồ minh họa
          </p>
          <h4 className="font-serif-editorial text-lg font-semibold text-[#0F172A] dark:text-[#E6EDF3]">
            Chu kỳ luân phiên NREM và REM trong đêm
          </h4>
        </div>
        <div className="inline-flex rounded-md border border-[#DCE3E8] bg-[#F4F6F8] p-1 dark:border-[#24303C] dark:bg-[#0D131A]">
          {[
            { id: 'all', label: 'Toàn đêm' },
            { id: 'nrem', label: 'NREM' },
            { id: 'rem', label: 'REM' },
          ].map((btn) => (
            <button
              key={btn.id}
              type="button"
              onClick={() => setFocus(btn.id as typeof focus)}
              className={`cursor-pointer rounded px-2.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                focus === btn.id
                  ? 'bg-white text-[#1B4965] shadow-xs dark:bg-[#1B2836] dark:text-[#7CC0E3]'
                  : 'text-[#475569] hover:text-[#0F172A] dark:text-[#94A3B8]'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>

      <svg
        viewBox="0 0 580 128"
        className="mb-4 w-full"
        role="img"
        aria-label="Biểu đồ minh họa các giai đoạn ngủ NREM và REM"
      >
        {/* Horizontal reference bands */}
        <rect
          x="20"
          y="28"
          width="540"
          height="16"
          className={
            focus === 'rem'
              ? 'fill-[#1B4965]/20 dark:fill-[#7CC0E3]/25'
              : 'fill-[#EEF3F6] dark:fill-[#1A2530]'
          }
        />
        <rect
          x="20"
          y="64"
          width="540"
          height="32"
          className={
            focus === 'nrem'
              ? 'fill-[#3B7A8C]/20 dark:fill-[#5DA4B8]/25'
              : 'fill-[#F4F6F8] dark:fill-[#141D26]'
          }
        />

        {/* Labels on Y axis */}
        <text x="16" y="26" textAnchor="end" className="fill-[#64748B] text-[9px] dark:fill-[#94A3B8]">
          Thức
        </text>
        <text x="16" y="40" textAnchor="end" className="fill-[#1B4965] text-[9px] font-semibold dark:fill-[#7CC0E3]">
          REM
        </text>
        <text x="16" y="84" textAnchor="end" className="fill-[#475569] text-[9px] font-medium dark:fill-[#94A3B8]">
          NREM
        </text>

        {/* Main hypnogram curve */}
        <polyline
          points={points}
          fill="none"
          stroke="#1B4965"
          strokeWidth="2.5"
          strokeLinejoin="round"
          className="dark:stroke-[#7CC0E3]"
        />

        {/* X axis ticks */}
        {['0 giờ', '2 giờ', '4 giờ', '6 giờ', '8 giờ'].map((label, i) => (
          <text
            key={label}
            x={25 + i * 130}
            y="116"
            textAnchor="middle"
            className="fill-[#64748B] text-[10px] font-mono-tabular dark:fill-[#94A3B8]"
          >
            {label}
          </text>
        ))}
      </svg>

      <div className="grid gap-3 sm:grid-cols-2">
        {SLEEP_PHASES.map((phase) => {
          const isHighlighted = focus === 'all' || focus === phase.id;
          return (
            <div
              key={phase.id}
              className={`rounded-md border p-3.5 text-xs leading-relaxed transition-opacity ${
                isHighlighted
                  ? 'border-[#DCE3E8] bg-[#F7F9FB] text-[#334155] opacity-100 dark:border-[#24303C] dark:bg-[#0F161E] dark:text-[#CBD5E1]'
                  : 'border-[#E6ECF0] bg-[#F7F9FB] text-[#64748B] opacity-45 dark:border-[#1E2934] dark:bg-[#0F161E]'
              }`}
            >
              <p className="mb-1 font-semibold text-[#0F172A] dark:text-[#E6EDF3]">
                {phase.label}
              </p>
              <p>{phase.desc}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
