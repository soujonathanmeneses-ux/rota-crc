// Ícones da interface (Phosphor). Mantém os nomes usados no app para trocar a
// biblioteca num lugar só. Peso padrão "regular"; `fill` diferente de "none"
// vira o peso "fill"; `strokeWidth` >= 2.5 vira "bold"; `weight` explícito vence.
import {
  ArrowCounterClockwise as PArrowCounterClockwise, ArrowLeft as PArrowLeft, ArrowRight as PArrowRight, ArrowSquareOut as PArrowSquareOut, Bank as PBank, Barbell as PBarbell, BookOpen as PBookOpen, Books as PBooks, Brain as PBrain, Calculator as PCalculator, CalendarCheck as PCalendarCheck, CalendarDots as PCalendarDots, Cards as PCards, CaretDown as PCaretDown, ChartBar as PChartBar, ChartLine as PChartLine, Check as PCheck, CheckCircle as PCheckCircle, Circle as PCircle, CircleDashed as PCircleDashed, Clock as PClock, Crosshair as PCrosshair, Receipt as PReceipt, Megaphone as PMegaphone, Devices as PDevices, DotsThreeOutline as PDotsThreeOutline, DownloadSimple as PDownloadSimple, Factory as PFactory, FileMagnifyingGlass as PFileMagnifyingGlass, FileText as PFileText, Fire as PFire, Flag as PFlag, FlagCheckered as PFlagCheckered, Footprints as PFootprints, Gauge as PGauge, Gavel as PGavel, Hourglass as PHourglass, House as PHouse, Info as PInfo, Lightbulb as PLightbulb, Lightning as PLightning, ListChecks as PListChecks, ListMagnifyingGlass as PListMagnifyingGlass, Lock as PLock, LockOpen as PLockOpen, MagnifyingGlass as PMagnifyingGlass, MapTrifold as PMapTrifold, Medal as PMedal, Monitor as PMonitor, Moon as PMoon, NotePencil as PNotePencil, Package as PPackage, Path as PPath, PencilSimple as PPencilSimple, Play as PPlay, Question as PQuestion, Repeat as PRepeat, RoadHorizon as PRoadHorizon, Scales as PScales, Scroll as PScroll, SealCheck as PSealCheck, ShareNetwork as PShareNetwork, ShieldCheck as PShieldCheck, Shuffle as PShuffle, Signpost as PSignpost, Sparkle as PSparkle, Star as PStar, Sun as PSun, Target as PTarget, TextAa as PTextAa, Timer as PTimer, Trash as PTrash, TreeStructure as PTreeStructure, Trophy as PTrophy, UploadSimple as PUploadSimple, Wall as PWall, Warning as PWarning, X as PX, XCircle as PXCircle,
} from '@phosphor-icons/react'

function mk(Comp, padrao = 'regular') {
  function Icone({ fill, strokeWidth, weight, ...rest }) {
    let w = weight || padrao
    if (!weight && fill && fill !== 'none') w = 'fill'
    else if (!weight && strokeWidth >= 2.5) w = 'bold'
    const style = fill && fill !== 'none' && fill !== 'currentColor' ? { color: fill, ...rest.style } : rest.style
    return <Comp weight={w} {...rest} style={style} />
  }
  return Icone
}

export const House = mk(PHouse)
export const Route = mk(PPath)
export const ChartColumn = mk(PChartBar)
export const Timer = mk(PTimer)
export const Layers = mk(PCards)
export const Gauge = mk(PGauge)
export const CalendarDays = mk(PCalendarDots)
export const Ellipsis = mk(PDotsThreeOutline)
export const Flame = mk(PFire, 'fill')
export const Sun = mk(PSun)
export const Moon = mk(PMoon)
export const Zap = mk(PLightning, 'fill')
export const ListChecks = mk(PListChecks)
export const Trophy = mk(PTrophy)
export const Scale = mk(PScales)
export const Package = mk(PPackage)
export const Network = mk(PTreeStructure)
export const Lightbulb = mk(PLightbulb)
export const ScrollText = mk(PScroll)
export const Factory = mk(PFactory)
export const ChartLine = mk(PChartLine)
export const Calculator = mk(PCalculator)
export const ShieldCheck = mk(PShieldCheck)
export const Type = mk(PTextAa)
export const Gavel = mk(PGavel)
export const Landmark = mk(PBank)
export const Target = mk(PTarget)
export const SearchCheck = mk(PListMagnifyingGlass)
export const FileSearch = mk(PFileMagnifyingGlass)
export const CircleCheck = mk(PCheckCircle)
export const CircleX = mk(PXCircle)
export const ArrowRight = mk(PArrowRight)
export const ArrowLeft = mk(PArrowLeft)
export const TriangleAlert = mk(PWarning)
export const Sparkles = mk(PSparkle)
export const Download = mk(PDownloadSimple)
export const Upload = mk(PUploadSimple)
export const Trash2 = mk(PTrash)
export const Monitor = mk(PMonitor)
export const BookOpen = mk(PBookOpen)
export const Flag = mk(PFlag)
export const Clock = mk(PClock)
export const Star = mk(PStar)
export const RotateCcw = mk(PArrowCounterClockwise)
export const ExternalLink = mk(PArrowSquareOut)
export const NotebookPen = mk(PNotePencil)
export const Circle = mk(PCircle)
export const Check = mk(PCheck, 'bold')
export const FileText = mk(PFileText)
export const Info = mk(PInfo)
export const Share2 = mk(PShareNetwork)
export const Play = mk(PPlay)
export const Shuffle = mk(PShuffle)
export const CircleDashed = mk(PCircleDashed)
export const ChevronDown = mk(PCaretDown)
export const X = mk(PX)
export const Search = mk(PMagnifyingGlass)
export const Unlock = mk(PLockOpen)
export const Lock = mk(PLock)

// usados nas conquistas
export const Footprints = mk(PFootprints)
export const PencilSimple = mk(PPencilSimple)
export const Wall = mk(PWall)
export const Signpost = mk(PSignpost)
export const FlagCheckered = mk(PFlagCheckered)
export const MapTrifold = mk(PMapTrifold)
export const Crosshair = mk(PCrosshair)
export const SealCheck = mk(PSealCheck)
export const Books = mk(PBooks)
export const Barbell = mk(PBarbell)
export const Medal = mk(PMedal)
export const CalendarCheck = mk(PCalendarCheck)
export const Hourglass = mk(PHourglass)
export const Brain = mk(PBrain)
export const Repeat = mk(PRepeat)
export const Question = mk(PQuestion)
export const RoadHorizon = mk(PRoadHorizon)
export const DevicesIcon = mk(PDevices)
export const Receipt = mk(PReceipt)
export const Megaphone = mk(PMegaphone)
