import { HiExternalLink } from "react-icons/hi";
import MdView from "../../ui/markdown/MdView";
import { Career } from "@/src/lib/api/type";
import { CareerTimelineYear, placeCareersOnTimeline } from "@/src/lib/api/queries/career";


type Props = {
    careers: Career[]
    years: CareerTimelineYear[]
}

const CareerTimeline = ({ careers, years }: Props) => {
    const placed = placeCareersOnTimeline(careers, years.map((year) => year.name));
    const laneCount = Math.max(1, ...placed.map((item) => item.lane + 1));
    const colorOfYear = new Map(years.map((year) => [Number(year.name), year.color]));

    return (
        <div
            className="grid w-full"
            style={{
                minWidth: `calc(7.5rem + ${laneCount} * 16rem)`,
                gridTemplateColumns: `7.5rem repeat(${laneCount}, minmax(16rem, 1fr))`,
                gridTemplateRows: `repeat(${years.length}, minmax(6.5rem, auto))`,
            }}
        >
            {years.map((year, index) => (
                <div
                    key={`year-line-${year.name}`}
                    aria-hidden
                    className="pointer-events-none border-b border-divider"
                    style={{ gridColumn: "1 / -1", gridRow: index + 1 }}
                />
            ))}

            {years.map((year, index) => (
                <div
                    key={`year-label-${year.name}`}
                    className="sticky left-0 z-20 flex items-center bg-card pr-3"
                    style={{ gridColumn: 1, gridRow: index + 1 }}
                >
                    <div className="size-4 shrink-0 rounded-full" style={{ background: year.color }} />
                    <div className="whitespace-nowrap p-2 font-medium">{year.name}</div>
                </div>
            ))}

            {placed.map((item) => {
                const spansSeveralYears = item.endYear !== item.startYear;
                const untilLabel = item.ongoing ? "présent" : String(item.endYear);

                return (
                    <div
                        key={`career-span-${item.career.position}`}
                        className="z-10 min-h-0 p-2"
                        style={{
                            gridColumn: item.lane + 2,
                            gridRow: `${item.rowStart} / ${item.rowEnd + 1}`,
                        }}
                    >
                        <article className="flex h-full gap-3 rounded-2xl border border-surface-border bg-surface p-4 shadow-md transition duration-300 hover:bg-surface-hover dark:[--tw-shadow-color:color-mix(in_srgb,var(--shadow-tint)_50%,transparent)]">
                            <div
                                className="w-1.5 shrink-0 rounded-full"
                                style={{ background: colorOfYear.get(item.startYear) }}
                            />
                            <div className="flex min-w-0 flex-1 flex-col">
                                <div className="text-sm text-muted-foreground">{item.career.duration}</div>
                                <h2 className="mt-2 font-title text-xl font-medium break-words">{item.career.position}</h2>
                                <div className="my-2 text-muted-foreground">
                                    <MdView content={item.career.points} />
                                </div>
                                <CompanyLink career={item.career} />
                                {spansSeveralYears && (
                                    <p className="mt-auto pt-4 text-xs text-muted-foreground">
                                        depuis {item.startYear} jusqu&apos;à {untilLabel}
                                    </p>
                                )}
                            </div>
                        </article>
                    </div>
                );
            })}
        </div>
    );
}

const CompanyLink = ({ career }: { career: Career }) => {
    if (!career.website || career.website === "#") return null;

    return (
        <a href={career.website} target="_blank" className="flex h-fit text-nowrap">
            <div className="my-2 flex w-fit items-center justify-end gap-2 rounded-xl bg-muted p-2 text-center text-sm text-muted-foreground shadow transition-all duration-300 ease-in-out hover:-translate-y-1 hover:translate-x-1">
                {career.company}
                <HiExternalLink />
            </div>
        </a>
    );
};

export default CareerTimeline
