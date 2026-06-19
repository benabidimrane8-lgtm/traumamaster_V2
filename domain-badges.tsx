import { Badge } from "@/components/ui/badge";
import {
  BODY_REGION_LABELS,
  CASE_STATUS_LABELS,
  CASE_TYPE_LABELS,
  DIFFICULTY_LABELS,
  type BodyRegion,
  type CaseStatusValue,
  type CaseType,
  type DifficultyLevel,
} from "@/lib/types";
import {
  Activity,
  AlertTriangle,
  Bone,
  CircleDot,
  CircleCheck,
  Scan,
  Stethoscope,
  ClipboardList,
} from "lucide-react";

export function DifficultyBadge({ level }: { level: DifficultyLevel }) {
  const tone = level === "debutant" ? "cyan" : level === "intermediaire" ? "blue" : "amber";
  return <Badge tone={tone}>{DIFFICULTY_LABELS[level]}</Badge>;
}

export function BodyRegionBadge({ region }: { region: BodyRegion }) {
  return (
    <Badge tone="neutral" icon={<Bone className="size-3" />}>
      {BODY_REGION_LABELS[region]}
    </Badge>
  );
}

const caseTypeIcons: Record<CaseType, React.ReactNode> = {
  qcm: <ClipboardList className="size-3" />,
  radio: <Scan className="size-3" />,
  cat: <Stethoscope className="size-3" />,
  cas_clinique: <Activity className="size-3" />,
};

export function CaseTypeBadge({ type }: { type: CaseType }) {
  return (
    <Badge tone="neutral" icon={caseTypeIcons[type]}>
      {CASE_TYPE_LABELS[type]}
    </Badge>
  );
}

export function EmergencyBadge() {
  return (
    <Badge tone="critical" icon={<AlertTriangle className="size-3" />}>
      Urgence
    </Badge>
  );
}

export function StatusBadge({ status }: { status: CaseStatusValue }) {
  if (status === "termine") {
    return (
      <Badge tone="success" icon={<CircleCheck className="size-3" />}>
        {CASE_STATUS_LABELS[status]}
      </Badge>
    );
  }
  if (status === "en_cours") {
    return (
      <Badge tone="blue" icon={<CircleDot className="size-3" />}>
        {CASE_STATUS_LABELS[status]}
      </Badge>
    );
  }
  return <Badge tone="neutral">{CASE_STATUS_LABELS[status]}</Badge>;
}
