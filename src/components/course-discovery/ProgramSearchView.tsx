import { useState, useEffect, useCallback, useMemo, useRef } from "react";
import { Link, useLocation, useSearchParams } from "react-router-dom";
import { supabase, isSupabaseConfigured } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { useDebounce } from "@/hooks/useDebounce";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
} from "@/components/ui/card";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import BackButton from "@/components/BackButton";
import { CourseCard, type Course } from "@/components/student/CourseCard";
import { ProgramComparison } from "@/components/course-discovery/ProgramComparison";
import { SAMPLE_PROGRAMS } from "@/data/programs-sample";
import {
  Search,
  SlidersHorizontal,
  ChevronDown,
  ChevronsUpDown,
  Check,
  X,
  } from "lucide-react";
import { useTranslation } from "react-i18next";
import { SEO } from "@/components/SEO";
import { cn } from "@/lib/utils";
import { courseSearchParams, normalizeCourseSearch, parseIntake, validateCourseSearchState } from "@/lib/courseSearch";
import { logAnalyticsEvent, logCourseDiscoveryEvent } from "@/lib/analytics";
import { navigationStateFromCurrentPage } from "@/lib/marketplacePresentation";
import { type ComparisonOption } from "@/lib/universityComparison";
import { sortComparisonOptions, type ComparisonSort } from "@/lib/universityComparison";

// --- University Images ---
import oxfordImg from "@/assets/university-oxford.jpg";
import harvardImg from "@/assets/university-harvard.jpg";
import mitImg from "@/assets/university-mit.jpg";
import cambridgeImg from "@/assets/university-cambridge.jpg";
import stanfordImg from "@/assets/university-stanford.jpg";
import torontoImg from "@/assets/university-toronto.jpg";
import melbourneImg from "@/assets/university-melbourne.jpg";
import yaleImg from "@/assets/university-yale.jpg";
import princetonImg from "@/assets/university-princeton.jpg";
import uclImg from "@/assets/university-ucl.jpg";
import imperialImg from "@/assets/university-imperial.jpg";
import edinburghImg from "@/assets/university-edinburgh.jpg";
import defaultUniversityImg from "@/assets/university-default.jpg";

import { STUDY_DESTINATIONS } from "@/lib/studyDestinations";

const PROGRAM_LEVELS = ["Undergraduate", "Postgraduate", "PHD"];
const MAJOR_DESTINATION_COUNTRIES = [...STUDY_DESTINATIONS];
const DESTINATION_UNAVAILABLE_MESSAGE = "We do not currently have course listings for this destination. Choose another country or ask an adviser about your options.";
const MAX_UNIVERSITY_RESULTS = 50;
const MAX_PROGRAM_RESULTS = 400;
const COURSES_PER_PAGE = 100;
const SEARCH_RPC_PAGE_SIZE = 100;
const SEARCH_RPC_MAX_RESULTS = 10_000;
const SEARCH_RESULTS_PER_PAGE = 24;

const DISCIPLINE_NORMALIZATION_MAP: Record<string, string> = {
  "Project Managament": "Project Management",
};

const normalizeDisciplineName = (discipline?: string | null): string | null => {
  if (!discipline) return null;
  const trimmed = discipline.trim();
  return DISCIPLINE_NORMALIZATION_MAP[trimmed] ?? trimmed;
};

interface University {
  id: string;
  name: string;
  country: string;
  city: string | null;
  logo_url: string | null;
  website: string | null;
  description: string | null;
  slug?: string | null;
}

interface Program {
  id: string;
  name: string;
  level: string;
  discipline: string;
  tuition_amount: number | null;
  tuition_currency: string;
  duration_months: number | null;
  university_id: string;
  image_url?: string | null;
  qualification?: string | null;
  next_intake_month?: number | null;
  next_intake_year?: number | null;
  intake_months?: number[] | null;

}

interface Scholarship {
  id: string;
  name: string;
  amount_cents: number | null;
  currency: string;
  coverage_type: string | null;
  university_id: string | null;
  program_id: string | null;
}

interface SearchResult {
  university: University;
  programs: Program[];
  scholarships: Scholarship[];
  matchingCount: number;
}

type FilterKey = "query" | "university" | "country" | "level" | "discipline" | "tuitionMax" | "depositMax" | "noApplicationFee" | "englishAlternative" | "scholarshipOnly" | "intake";
interface ActiveFilter { key: FilterKey; label: string }

// --- Helper: choose logo or fallback image ---
const getUniversityVisual = (name: string, logo: string | null): string => {
  const lower = name.toLowerCase();
  if (logo) return logo;
  if (lower.includes("oxford")) return oxfordImg;
  if (lower.includes("harvard")) return harvardImg;
  if (lower.includes("mit") || lower.includes("massachusetts")) return mitImg;
  if (lower.includes("cambridge")) return cambridgeImg;
  if (lower.includes("stanford")) return stanfordImg;
  if (lower.includes("toronto")) return torontoImg;
  if (lower.includes("melbourne")) return melbourneImg;
  if (lower.includes("yale")) return yaleImg;
  if (lower.includes("princeton")) return princetonImg;
  if (lower.includes("ucl") || lower.includes("university college london")) return uclImg;
  if (lower.includes("imperial")) return imperialImg;
  if (lower.includes("edinburgh")) return edinburghImg;
  return defaultUniversityImg;
};

// Helper function to transform course data to CourseCard format
const transformToCourseCardFormat = (
  course: Program &
    {
      university: University;
      next_intake_month?: number;
      next_intake_year?: number;
      applyUrl?: string;
      detailsUrl?: string;
      instant_submission?: boolean;
      is_unidoxia_partner?: boolean;
    },
): Course => {
  return {
    id: course.id,
    university_id: course.university_id,
    name: course.name,
    level: course.level,
    discipline: course.discipline,
    duration_months: course.duration_months,
    tuition_currency: course.tuition_currency,
    tuition_amount: course.tuition_amount,
    university_name: course.university.name,
    university_country: course.university.country,
    university_city: course.university.city || '',
    university_logo_url: course.university.logo_url || undefined,
    next_intake_month: course.next_intake_month,
    next_intake_year: course.next_intake_year,
    intake_months: course.intake_months ?? undefined,


    applyUrl: course.applyUrl,
    detailsUrl: course.detailsUrl || `/courses/${course.id}`,
    instant_submission: course.instant_submission,
    is_unidoxia_partner: course.is_unidoxia_partner,
  };
};


export interface ProgramSearchViewProps {
  variant?: "page" | "embedded";
  showBackButton?: boolean;
}

export function ProgramSearchView({ variant = "page", showBackButton = true }: ProgramSearchViewProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const { profile } = useAuth();
  
  // Initialize state from URL params if available
  const [searchTerm, setSearchTerm] = useState(searchParams.get("q") || searchParams.get("query") || "");
  const [selectedUniversity, setSelectedUniversity] = useState(searchParams.get("university") || "all");
  const [selectedCountry, setSelectedCountry] = useState(searchParams.get("country") || "all");
  const [selectedLevel, setSelectedLevel] = useState(searchParams.get("level") || "all");
  const [selectedDiscipline, setSelectedDiscipline] = useState(searchParams.get("discipline") || "all");
  const [maxFee, setMaxFee] = useState(searchParams.get("tuitionMax") || "");
  const [maxDeposit, setMaxDeposit] = useState(searchParams.get("depositMax") || "");
  const [noApplicationFee, setNoApplicationFee] = useState(searchParams.get("noApplicationFee") === "true");
  const [englishAlternative, setEnglishAlternative] = useState(searchParams.get("englishAlternative") === "true");
  const [onlyWithScholarships, setOnlyWithScholarships] = useState(searchParams.get("scholarshipOnly") === "true");
  const [selectedIntake, setSelectedIntake] = useState(searchParams.get("intake") || "all");
  const [searchPage, setSearchPage] = useState(Number(searchParams.get("page")) || 1);
  const [searchTotal, setSearchTotal] = useState(0);
  const [searchUniversityTotal, setSearchUniversityTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<SearchResult[]>([]);
  const [levels, setLevels] = useState<string[]>(PROGRAM_LEVELS);
  const [disciplines, setDisciplines] = useState<string[]>([]);
  const [universities, setUniversities] = useState<University[]>([]);
  const [universityFilterOpen, setUniversityFilterOpen] = useState(false);
  const [showMoreFilters, setShowMoreFilters] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [comparisonOptions, setComparisonOptions] = useState<ComparisonOption[]>([]);
  const [comparisonOpen, setComparisonOpen] = useState(false);
  const [sortBy, setSortBy] = useState<ComparisonSort>((searchParams.get("sort") as ComparisonSort) || "recommended");
  const [comparisonProfiles, setComparisonProfiles] = useState<Record<string, any>>({});
  const [validationMessage, setValidationMessage] = useState<string | null>(null);
  const destinationUnavailable = validationMessage === DESTINATION_UNAVAILABLE_MESSAGE;
  const { t } = useTranslation();
  const location = useLocation();
  const returnState = () => navigationStateFromCurrentPage(`${location.pathname}${location.search}`, "Back to search results", (location.state as any) ?? null, typeof window === "undefined" ? 0 : window.scrollY);

  // All courses listing state
  const [allCourses, setAllCourses] = useState<(Program & { university: University })[]>([]);
  const [loadingCourses, setLoadingCourses] = useState(true);
  const [currentCoursePage, setCurrentCoursePage] = useState(1);
  const [totalCourses, setTotalCourses] = useState(0);
  
  // Check if user is an agent/staff/admin to determine the correct apply URL
  const isAgentOrStaff = profile?.role === 'agent' || profile?.role === 'staff' || profile?.role === 'admin';
  
  // Get the correct apply URL based on user role
  const getApplyUrl = (programId: string) => {
    if (isAgentOrStaff) {
      return `/dashboard/applications/new?program=${programId}`;
    }
    return `/student/applications/new?program=${programId}`;
  };

  const toggleComparison = useCallback(async (course: Course) => {
    const alreadySelected = comparisonOptions.some((option) => option.programId === course.id);
    if (alreadySelected) {
      setComparisonOptions((current) => current.filter((option) => option.programId !== course.id));
      return;
    }
    if (comparisonOptions.length >= 4) return;

    const fallback: ComparisonOption = {
      programId: course.id,
      universityName: course.university_name,
      programName: course.name,
      country: course.university_country,
      city: course.university_city,
      level: course.level,
      tuitionAmount: course.tuition_amount,
      currency: course.tuition_currency,
      nextIntake: course.next_intake_year && course.next_intake_month
        ? `${course.next_intake_year}-${String(course.next_intake_month).padStart(2, "0")}-01`
        : null,
      verificationStatus: "unverified",
    };
    setComparisonOptions((current) => [...current, fallback]);
    void logAnalyticsEvent("comparison_item_added", { source: "course_discovery", properties: { program_id: course.id, university_id: course.university_id } });

    if (!isSupabaseConfigured) return;
    const { data } = await (supabase as any)
      .from("public_program_comparisons")
      .select("*")
      .eq("program_id", course.id)
      .maybeSingle();
    if (!data) return;
    setComparisonOptions((current) => current.map((option) => option.programId !== course.id ? option : {
      ...option,
      tuitionAmount: data.tuition_amount,
      currency: data.currency,
      initialDeposit: data.initial_deposit,
      applicationFee: data.application_fee,
      applicationFeeWaived: data.application_fee_waived,
      estimatedFirstYearCost: data.estimated_first_year_cost,
      scholarshipAvailable: data.scholarship_available,
      scholarshipMaximum: data.scholarship_maximum,
      englishSummary: data.english_summary,
      ieltsAlternativesAccepted: data.ielts_alternatives_accepted,
      noIeltsPathway: data.no_ielts_pathway,
      academicSummary: data.academic_summary,
      nextIntake: data.next_intake,
      applicationDeadline: data.application_deadline,
      sourceUrl: data.source_url,
      lastVerifiedAt: data.last_verified_at,
      academicYear: data.academic_year,
      verificationStatus: data.verification_status ?? "unverified",
    }));
  }, [comparisonOptions]);

  const showSEO = variant === "page";
  const shouldShowBackButton = variant === "page" && showBackButton;
  const containerClasses = cn(
    variant === "page" && "mobile-page-body",
    "p-4 md:p-8",
    variant === "page"
      ? "min-h-screen bg-background"
      : "rounded-3xl border border-border bg-card text-card-foreground shadow-lg",
  );
  const contentWrapperClasses = cn(
    "max-w-7xl mx-auto space-y-6",
    variant === "embedded" && "text-card-foreground",
  );
  const headingClass = cn(
    "font-bold",
    variant === "page" ? "text-4xl text-foreground" : "text-3xl",
  );
  const subheadingClass = "text-muted-foreground";

  // Debounce search term for better performance
  const debouncedSearchTerm = useDebounce(searchTerm, 300);

  // Track if this is the initial load
  const isInitialMount = useRef(true);
  const lastAnalyticsState = useRef("");
  const initialSearchPage = useRef(Number(searchParams.get("page")) || 1);
  const hasInitialQuery = useMemo(
    () =>
      Boolean(
        searchParams.get("q") ||
          searchParams.get("query") ||
          searchParams.get("university") ||
          searchParams.get("country") ||
          searchParams.get("level") ||
          searchParams.get("discipline") ||
          searchParams.get("maxFee") ||
          searchParams.get("tuitionMax") ||
          searchParams.get("depositMax") ||
          searchParams.get("noApplicationFee") ||
          searchParams.get("englishAlternative") ||
          searchParams.get("scholarshipOnly") ||
          searchParams.get("intake")
      ),
    [searchParams],
  );

  // Utility to exclude placeholder/test universities
  // Keep this generic so the exact Supabase query builder type is preserved (avoids TS mismatches)
  const applyRealUniversityFilters = <Q,>(
    query: Q,
  ): Q => {
    return (query as any)
      .not("name", "ilike", "%placeholder%")
      .not("name", "ilike", "%test university%")
      .not("name", "ilike", "%sample university%")
      .not("name", "ilike", "%demo university%");
  };

  // Load filter options once on mount
  useEffect(() => {
    const loadFilterOptions = async () => {
      try {
        const [programResult, universityResult] = await Promise.all([
          supabase.from("programs").select("level, discipline").eq("active", true),
          applyRealUniversityFilters(
            supabase
              .from("universities")
              .select("id, name, country, city, logo_url, website, description, slug")
              .eq("active", true)
              .order("name"),
          ),
        ]);
        const programs = programResult.data;

        if (programs) {
          setLevels(PROGRAM_LEVELS);
          const uniqueDisciplines = [
            ...new Set(programs.map((p) => normalizeDisciplineName(p.discipline)).filter(Boolean)),
          ].sort();
          setDisciplines(uniqueDisciplines);
        }
        if (universityResult.data) setUniversities(universityResult.data);
      } catch (error) {
        console.error("Error loading filters:", error);
      }
    };
    
    loadFilterOptions();
  }, []);

  // Load all courses on mount for browsing
  const loadAllCourses = useCallback(async (page: number = 1) => {
    const offset = (page - 1) * COURSES_PER_PAGE;

    try {
      setLoadingCourses(true);

      // Fallback to sample data when Supabase isn't configured
      if (!isSupabaseConfigured) {
        const filteredPrograms = SAMPLE_PROGRAMS.filter((program) => {
          if (selectedUniversity !== "all" && program.university_id !== selectedUniversity) return false;
          if (selectedCountry !== "all" && program.university_country !== selectedCountry) return false;
          if (selectedLevel !== "all" && program.level !== selectedLevel) return false;
          if (selectedDiscipline !== "all" && program.discipline !== selectedDiscipline) return false;
          if (maxFee && (program.tuition_amount == null || program.tuition_amount > parseFloat(maxFee))) return false;
          return true;
        });

        const paginated = filteredPrograms.slice(offset, offset + COURSES_PER_PAGE);

        const formattedCourses = paginated.map((program) => ({
          ...program,
          university: {
            id: program.university_id,
            name: program.university_name,
            country: program.university_country,
            city: program.university_city || null,
            logo_url: program.university_logo_url || null,
            website: null,
            description: null,
          },
        }));

        setAllCourses(formattedCourses);
        setCurrentCoursePage(page);
        setTotalCourses(filteredPrograms.length);
        return;
      }

      // Build query with filters
      let query = supabase
        .from("programs")
        .select(`
          id, name, level, discipline, tuition_amount, tuition_currency, duration_months, intake_months, university_id,
          universities!inner (id, name, country, city, logo_url, website, description, active)
        `, { count: "exact" })
        .eq("active", true)
        .eq("universities.active", true)
        .range(offset, offset + COURSES_PER_PAGE - 1)
        .order("name");

      query = applyRealUniversityFilters(query);

      // Apply filters if set
      if (selectedUniversity !== "all") {
        query = query.eq("university_id", selectedUniversity);
      }
      if (selectedCountry !== "all") {
        query = query.eq("universities.country", selectedCountry);
      }
      if (selectedLevel !== "all") {
        query = query.eq("level", selectedLevel);
      }
      if (selectedDiscipline !== "all") {
        query = query.eq("discipline", selectedDiscipline);
      }
      if (maxFee) {
        query = query.lte("tuition_amount", parseFloat(maxFee));
      }

      const { data, error, count } = await query;

      if (error) {
        console.error("Error loading courses:", error);
      }

      const formattedCourses = (data || []).map((p: any) => ({
        id: p.id,
        name: p.name,
        level: p.level,
        discipline: p.discipline,
        tuition_amount: p.tuition_amount,
        tuition_currency: p.tuition_currency,
        duration_months: p.duration_months,
        university_id: p.university_id,
        image_url: null,
        university: {
          id: p.universities.id,
          name: p.universities.name,
          country: p.universities.country,
          city: p.universities.city,
          logo_url: p.universities.logo_url,
          website: p.universities.website,
          description: p.universities.description,
        },
      }));

      setAllCourses(formattedCourses);
      setCurrentCoursePage(page);
      setTotalCourses(count ?? offset + formattedCourses.length);
    } catch (error) {
      console.error("Error loading courses:", error);
    } finally {
      setLoadingCourses(false);
    }
  }, [selectedUniversity, selectedCountry, selectedLevel, selectedDiscipline, maxFee]);

  // Initial load of courses
  useEffect(() => {
    loadAllCourses(1);
  }, [loadAllCourses]);

  // Reload courses when filters change (but only if not actively searching)
  useEffect(() => {
    if (!hasSearched) {
      loadAllCourses(1);
    }
  }, [selectedUniversity, selectedCountry, selectedLevel, selectedDiscipline, maxFee, hasSearched, loadAllCourses]);

  const totalCoursePages = useMemo(
    () => (totalCourses > 0 ? Math.ceil(totalCourses / COURSES_PER_PAGE) : 1),
    [totalCourses],
  );

  const searchCourses = useMemo(
    () =>
      results.flatMap((result) =>
        result.programs.map((program) =>
          transformToCourseCardFormat({
            ...program,
            university: result.university,
            detailsUrl: `/courses/${program.id}`,
          }),
        ),
      ),
    [results],
  );

  useEffect(() => {
    if (!isSupabaseConfigured || searchCourses.length === 0) return;
    const ids = searchCourses.map((course) => course.id);
    void (async () => {
      const { data } = await (supabase as any).from("public_program_comparisons").select("*").in("program_id", ids);
      if (!data) return;
      setComparisonProfiles((current) => ({ ...current, ...Object.fromEntries(data.map((profile: any) => [profile.program_id, profile])) }));
    })();
  }, [searchCourses]);

  const sortedSearchCourses = useMemo(() => {
    const options = searchCourses.map((course) => {
      const profile = comparisonProfiles[course.id];
      return ({
      programId: course.id, universityName: course.university_name, programName: course.name,
      country: course.university_country, city: course.university_city, level: course.level,
      tuitionAmount: profile?.tuition_amount ?? course.tuition_amount, currency: profile?.currency ?? course.tuition_currency,
      initialDeposit: profile?.initial_deposit, scholarshipMaximum: profile?.scholarship_maximum,
      scholarshipAvailable: profile?.scholarship_available, applicationFeeWaived: profile?.application_fee_waived,
      noIeltsPathway: profile?.no_ielts_pathway, ieltsAlternativesAccepted: profile?.ielts_alternatives_accepted,
      verificationStatus: profile?.verification_status,
      nextIntake: profile?.next_intake ?? (course.next_intake_year && course.next_intake_month ? `${course.next_intake_year}-${String(course.next_intake_month).padStart(2, "0")}-01` : null),
    });
    }).filter((option) => {
      if (maxDeposit && (option.initialDeposit == null || option.initialDeposit > Number(maxDeposit))) return false;
      if (noApplicationFee && !option.applicationFeeWaived) return false;
      if (englishAlternative && !option.noIeltsPathway && !option.ieltsAlternativesAccepted) return false;
      if (onlyWithScholarships && !option.scholarshipAvailable) return false;
      return true;
    });
    const order = new Map(sortComparisonOptions(options, sortBy).map((option, index) => [option.programId, index]));
    return searchCourses.filter((course) => order.has(course.id)).sort((a, b) => (order.get(a.id) ?? 0) - (order.get(b.id) ?? 0));
  }, [searchCourses, sortBy, comparisonProfiles, maxDeposit, noApplicationFee, englishAlternative, onlyWithScholarships]);
  const displayedSearchTotal = sortedSearchCourses.length;
  const displayedUniversityTotal = useMemo(() => new Set(sortedSearchCourses.map((course) => course.university_id)).size, [sortedSearchCourses]);
  const searchTotalPages = Math.max(1, Math.ceil(sortedSearchCourses.length / SEARCH_RESULTS_PER_PAGE));
  const visibleSearchCourses = useMemo(() => {
    const offset = (searchPage - 1) * SEARCH_RESULTS_PER_PAGE;
    return sortedSearchCourses.slice(offset, offset + SEARCH_RESULTS_PER_PAGE);
  }, [sortedSearchCourses, searchPage]);

  const paginationRange = useMemo<(number | string)[]>(() => {
    if (totalCoursePages <= 7) {
      return Array.from({ length: totalCoursePages }, (_, i) => i + 1);
    }

    const range: (number | string)[] = [1];
    const start = Math.max(2, currentCoursePage - 1);
    const end = Math.min(totalCoursePages - 1, currentCoursePage + 1);

    if (start > 2) {
      range.push("ellipsis-left");
    }

    for (let page = start; page <= end; page++) {
      range.push(page);
    }

    if (end < totalCoursePages - 1) {
      range.push("ellipsis-right");
    }

    range.push(totalCoursePages);
    return range;
  }, [currentCoursePage, totalCoursePages]);

  const courseRangeStart = totalCourses === 0 ? 0 : (currentCoursePage - 1) * COURSES_PER_PAGE + 1;
  const courseRangeEnd = totalCourses === 0 ? 0 : Math.min(totalCourses, currentCoursePage * COURSES_PER_PAGE);

  const handleCoursePageChange = (page: number) => {
    if (page < 1 || page > totalCoursePages || page === currentCoursePage) return;
    loadAllCourses(page);
  };

  const optionalFilterCount = [
    selectedUniversity !== "all",
    selectedDiscipline !== "all",
    Boolean(maxFee),
    Boolean(maxDeposit),
    noApplicationFee,
    englishAlternative,
    onlyWithScholarships,
    selectedIntake !== "all",
  ].filter(Boolean).length;

  const activeFilters = useMemo<ActiveFilter[]>(() => {
    const selectedUniversityName = universities.find((university) => university.id === selectedUniversity)?.name;
    return [
      searchTerm.trim() ? { key: "query" as const, label: `Search: ${searchTerm.trim()}` } : null,
      selectedUniversity !== "all" ? { key: "university" as const, label: selectedUniversityName || "Selected university" } : null,
      selectedCountry !== "all" ? { key: "country" as const, label: selectedCountry } : null,
      selectedLevel !== "all" ? { key: "level" as const, label: selectedLevel } : null,
      selectedDiscipline !== "all" ? { key: "discipline" as const, label: selectedDiscipline } : null,
      maxFee ? { key: "tuitionMax" as const, label: `Tuition ≤ ${new Intl.NumberFormat("en-GB", { maximumFractionDigits: 0 }).format(Number(maxFee))}` } : null,
      maxDeposit ? { key: "depositMax" as const, label: `Deposit ≤ ${new Intl.NumberFormat("en-GB", { maximumFractionDigits: 0 }).format(Number(maxDeposit))}` } : null,
      noApplicationFee ? { key: "noApplicationFee" as const, label: "No application fee" } : null,
      englishAlternative ? { key: "englishAlternative" as const, label: "IELTS alternative accepted" } : null,
      onlyWithScholarships ? { key: "scholarshipOnly" as const, label: "Scholarship available" } : null,
      selectedIntake !== "all" ? { key: "intake" as const, label: `Intake: ${selectedIntake}` } : null,
    ].filter((filter): filter is ActiveFilter => Boolean(filter));
  }, [universities, searchTerm, selectedUniversity, selectedCountry, selectedLevel, selectedDiscipline, maxFee, maxDeposit, noApplicationFee, englishAlternative, onlyWithScholarships, selectedIntake]);

  useEffect(() => {
    if (!hasSearched || loading) return;
    const signature = JSON.stringify({ filters: activeFilters.map((filter) => [filter.key, filter.label]), displayedSearchTotal });
    if (lastAnalyticsState.current === signature) return;
    const previous = lastAnalyticsState.current;
    lastAnalyticsState.current = signature;
    logCourseDiscoveryEvent("course_search", { destination: selectedCountry, study_level: selectedLevel, active_filter_count: activeFilters.length, result_count: displayedSearchTotal });
    if (previous && activeFilters.length > 0) {
      const latest = activeFilters[activeFilters.length - 1];
      logCourseDiscoveryEvent("filter_applied", { filter_type: latest.key, filter_value: latest.label, result_count: displayedSearchTotal });
    }
    if (displayedSearchTotal === 0) {
      logCourseDiscoveryEvent("zero_results", { active_filter_count: activeFilters.length, destination: selectedCountry, study_level: selectedLevel });
    }
  }, [activeFilters, displayedSearchTotal, hasSearched, loading, selectedCountry, selectedLevel]);

  const clearFilters = () => {
    setSearchTerm("");
    setSelectedUniversity("all");
    setSelectedCountry("all");
    setSelectedLevel("all");
    setSelectedDiscipline("all");
    setMaxFee("");
    setMaxDeposit("");
    setNoApplicationFee(false);
    setEnglishAlternative(false);
    setOnlyWithScholarships(false);
    setSelectedIntake("all");
    setSearchPage(1);
    setSearchTotal(0);
    setSearchParams({});
    setHasSearched(false);
    setValidationMessage(null);
    logCourseDiscoveryEvent("reset_filters", { previous_filter_count: activeFilters.length });
  };

  const removeFilter = (key: FilterKey) => {
    const removed = activeFilters.find((filter) => filter.key === key);
    if (key === "query") setSearchTerm("");
    if (key === "university") setSelectedUniversity("all");
    if (key === "country") setSelectedCountry("all");
    if (key === "level") setSelectedLevel("all");
    if (key === "discipline") setSelectedDiscipline("all");
    if (key === "tuitionMax") setMaxFee("");
    if (key === "depositMax") setMaxDeposit("");
    if (key === "noApplicationFee") setNoApplicationFee(false);
    if (key === "englishAlternative") setEnglishAlternative(false);
    if (key === "scholarshipOnly") setOnlyWithScholarships(false);
    if (key === "intake") setSelectedIntake("all");
    setSearchPage(1);
    setValidationMessage(null);
    logCourseDiscoveryEvent("filter_removed", { filter_type: key, filter_value: removed?.label || key });
  };

  const handleSearchPageChange = (page: number) => {
    if (page < 1 || page > searchTotalPages || page === searchPage) return;
    setSearchPage(page);
    setSearchParams(
      courseSearchParams({
        q: debouncedSearchTerm,
        university: selectedUniversity,
        country: selectedCountry,
        level: selectedLevel,
        intake: selectedIntake,
        page,
      }),
    );
    window.requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: "smooth" }));
  };

  const handleSearch = useCallback(async (page = 1) => {
    setHasSearched(true);
    setLoading(true);
    setValidationMessage(null);
    const validation = validateCourseSearchState({ tuitionMax: maxFee, depositMax: maxDeposit, intake: selectedIntake, sort: sortBy });
    if (!validation.success) {
      setValidationMessage(Object.values(validation.fields)[0] || "Some selected filters are invalid or conflicting.");
      setResults([]);
      setSearchTotal(0);
      setLoading(false);
      return;
    }
    try {
      if (isSupabaseConfigured) {
        const rawUrlFilters = Object.fromEntries(searchParams.entries());
        const rawBoolean = (key: "noApplicationFee" | "englishAlternative" | "scholarshipOnly", value: boolean) =>
          rawUrlFilters[key] && !["true", "false"].includes(rawUrlFilters[key]) ? rawUrlFilters[key] : value;
        const { data: serverValidation, error: validationError } = await (supabase as any).rpc("validate_course_search_filters", {
          p_filters: {
            ...rawUrlFilters,
            query: debouncedSearchTerm, university: selectedUniversity, country: selectedCountry,
            level: selectedLevel, discipline: selectedDiscipline, tuitionMax: maxFee,
            depositMax: maxDeposit,
            noApplicationFee: rawBoolean("noApplicationFee", noApplicationFee),
            englishAlternative: rawBoolean("englishAlternative", englishAlternative),
            scholarshipOnly: rawBoolean("scholarshipOnly", onlyWithScholarships),
            intake: selectedIntake, sort: sortBy, page,
          },
        });
        if (validationError) throw new Error("Course filter validation is temporarily unavailable.");
        if (serverValidation?.success === false) {
          const fields = serverValidation.fields || {};
          const unavailableCountry = fields.country && Object.keys(fields).length === 1 &&
            MAJOR_DESTINATION_COUNTRIES.some(country => country === selectedCountry);
          setValidationMessage(unavailableCountry ? DESTINATION_UNAVAILABLE_MESSAGE : Object.values(fields)[0] as string || serverValidation.message);
          setResults([]);
          setSearchTotal(0);
          return;
        }
      }
      // Fallback search when Supabase isn't configured
      if (!isSupabaseConfigured) {
        const searchQuery = debouncedSearchTerm?.trim().toLowerCase() || "";

        const matchesSearch = (program: typeof SAMPLE_PROGRAMS[number]) => {
          if (!searchQuery) return true;
          return (
            program.name.toLowerCase().includes(searchQuery) ||
            program.university_name.toLowerCase().includes(searchQuery)
          );
        };

        const filteredPrograms = SAMPLE_PROGRAMS.filter((program) => {
          if (!matchesSearch(program)) return false;
          if (selectedUniversity !== "all" && program.university_id !== selectedUniversity) return false;
          if (selectedCountry !== "all" && program.university_country !== selectedCountry) return false;
          if (selectedLevel !== "all" && program.level !== selectedLevel) return false;
          if (selectedDiscipline !== "all" && program.discipline !== selectedDiscipline) return false;
          if (maxFee && (program.tuition_amount == null || program.tuition_amount > parseFloat(maxFee))) return false;
          return true;
        });

        const universitiesMap = new Map<string, SearchResult>();

        filteredPrograms.forEach((program) => {
          const existing = universitiesMap.get(program.university_id);
          const university: University = {
            id: program.university_id,
            name: program.university_name,
            country: program.university_country,
            city: program.university_city,
            logo_url: program.university_logo_url || null,
            website: null,
            description: null,
          };

          if (!existing) {
            universitiesMap.set(program.university_id, {
              university,
              programs: [program],
              scholarships: [],
              matchingCount: 1,
            });
            return;
          }

          existing.programs.push(program);
          existing.matchingCount += 1;
        });

        const fallbackResults = Array.from(universitiesMap.values());
        setResults(fallbackResults);
        setSearchTotal(filteredPrograms.length);
        setSearchUniversityTotal(fallbackResults.length);
        setSearchPage(page);
        setSearchParams(courseSearchParams({
          q: debouncedSearchTerm,
          university: selectedUniversity,
          country: selectedCountry,
          level: selectedLevel,
          intake: selectedIntake,
          discipline: selectedDiscipline, tuitionMax: maxFee, depositMax: maxDeposit,
          noApplicationFee, englishAlternative, scholarshipOnly: onlyWithScholarships, sort: sortBy,
          page,
        }));
        return;
      }

      const normalizedQuery = normalizeCourseSearch(debouncedSearchTerm || "");
      const intake = parseIntake(selectedIntake);
      const searchRpc = (offset: number) => (supabase as any).rpc("search_programmes", {
        p_query: normalizedQuery,
        p_university_id: selectedUniversity === "all" ? null : selectedUniversity,
        p_country: selectedCountry === "all" ? null : selectedCountry,
        p_level: selectedLevel === "all" ? null : selectedLevel,
        p_intake_year: intake.year,
        p_intake_month: intake.month,
        p_limit: SEARCH_RPC_PAGE_SIZE,
        p_offset: offset,
      });
      const { data: firstRpcPage, error: rpcError } = await searchRpc(0);
      if (!rpcError) {
        const total = Number(firstRpcPage?.[0]?.total_count || 0);
        const remainingOffsets = Array.from(
          { length: Math.max(0, Math.ceil(Math.min(total, SEARCH_RPC_MAX_RESULTS) / SEARCH_RPC_PAGE_SIZE) - 1) },
          (_, index) => (index + 1) * SEARCH_RPC_PAGE_SIZE,
        );
        const remainingPages = await Promise.all(remainingOffsets.map(async (offset) => {
          const { data, error } = await searchRpc(offset);
          if (error) throw error;
          return data || [];
        }));
        const rpcRows = [...(firstRpcPage || []), ...remainingPages.flat()];
        const universityMap = new Map<string, SearchResult>();
        for (const row of rpcRows) {
          const university: University = {
            id: row.university_id, name: row.university_name, country: row.university_country,
            city: row.university_city, logo_url: row.university_logo_url, website: null, description: null, slug: row.university_slug,
          };
          const program: Program = {
            id: row.id, name: row.name, level: row.level, discipline: row.discipline,
            tuition_amount: row.tuition_amount, tuition_currency: row.tuition_currency,
            duration_months: row.duration_months, university_id: row.university_id,
            qualification: row.qualification, next_intake_year: row.next_intake_year, next_intake_month: row.next_intake_month,
            intake_months: row.intake_months,

          };
          const existing = universityMap.get(row.university_id);
          if (existing) existing.programs.push(program);
          else universityMap.set(row.university_id, { university, programs: [program], scholarships: [], matchingCount: Number(row.university_match_count || 1) });
        }
        const completeResults = [...universityMap.values()]
          .filter((result) => {
            if (selectedDiscipline !== "all" && !result.programs.some((program) => program.discipline === selectedDiscipline)) return false;
            if (maxFee && !result.programs.some((program) => program.tuition_amount != null && program.tuition_amount <= Number(maxFee))) return false;
            return true;
          })
          .map((result) => ({
            ...result,
            programs: result.programs.filter((program) =>
              (selectedDiscipline === "all" || program.discipline === selectedDiscipline)
              && (!maxFee || (program.tuition_amount != null && program.tuition_amount <= Number(maxFee))),
            ),
          }))
          .map((result) => ({ ...result, matchingCount: result.programs.length }))
          .sort((a, b) => a.university.name.localeCompare(b.university.name));
        const visibleTotal = completeResults.reduce((sum, result) => sum + result.programs.length, 0);
        setResults(completeResults);
        setSearchTotal(selectedDiscipline !== "all" || Boolean(maxFee) ? visibleTotal : total);
        setSearchUniversityTotal(completeResults.length);
        setSearchPage(page);
        setSearchParams(courseSearchParams({ q: debouncedSearchTerm, university: selectedUniversity, country: selectedCountry, level: selectedLevel, intake: selectedIntake, discipline: selectedDiscipline, tuitionMax: maxFee, depositMax: maxDeposit, noApplicationFee, englishAlternative, scholarshipOnly: onlyWithScholarships, sort: sortBy, page }));
        return;
      }
      console.warn("Database catalogue search unavailable; using legacy search", rpcError);

      // Legacy query fallback for environments where the migration is not applied yet.
      const searchQuery = debouncedSearchTerm?.trim().toLowerCase() || "";
      
      // Query universities
      let uniQuery = supabase
        .from("universities")
        .select("id, name, country, city, logo_url, website, description")
        .eq("active", true)
        .limit(MAX_UNIVERSITY_RESULTS);

      uniQuery = applyRealUniversityFilters(uniQuery);

      if (selectedUniversity !== "all") {
        uniQuery = uniQuery.eq("id", selectedUniversity);
      }
      
      if (searchQuery) {
        uniQuery = uniQuery.ilike("name", `%${searchQuery}%`);
      }
      if (selectedCountry !== "all") {
        uniQuery = uniQuery.eq("country", selectedCountry);
      }

      // Query programs in parallel if we have a search term (to also match program names)
        const programSearchQuery = searchQuery
          ? supabase
              .from("programs")
              .select("university_id")
              .eq("active", true)
              .ilike("name", `%${searchQuery}%`)
              .limit(MAX_PROGRAM_RESULTS)
          : null;

      // Execute queries in parallel
      const [uniResult, progMatchResult] = await Promise.all([
        uniQuery,
        programSearchQuery
      ]);

      if (uniResult.error) throw uniResult.error;

      let universitiesData = uniResult.data || [];
      
      // If we searched for programs by name, get those universities too
      if (progMatchResult?.data?.length) {
        const programUniIds = new Set(progMatchResult.data.map(p => p.university_id));
        
        // Fetch universities that matched via program name but weren't already found
        const existingUniIds = new Set(universitiesData.map(u => u.id));
        const missingUniIds = [...programUniIds].filter(id => !existingUniIds.has(id));
        
        if (missingUniIds.length > 0) {
          const { data: additionalUnis } = await applyRealUniversityFilters(
            supabase
              .from("universities")
              .select("id, name, country, city, logo_url, website, description")
              .in("id", missingUniIds)
              .eq("active", true),
          );
          
          if (additionalUnis) {
            // Apply country filter to additional universities
            const filteredAdditional = additionalUnis.filter((university) =>
              (selectedCountry === "all" || university.country === selectedCountry)
              && (selectedUniversity === "all" || university.id === selectedUniversity),
            );
            universitiesData = [...universitiesData, ...filteredAdditional];
          }
        }
      }

      if (!universitiesData.length) {
        setResults([]);
        setLoading(false);
        return;
      }

      // Deduplicate universities by name (case-insensitive)
      const seenNames = new Set<string>();
      const universities = universitiesData.filter((uni) => {
        const normalizedName = uni.name.toLowerCase().trim();
        if (seenNames.has(normalizedName)) {
          return false;
        }
        seenNames.add(normalizedName);
        return true;
      });

      const uniIds = universities.map((u) => u.id);
      
      // Build program query with filters
      let progQuery = supabase
        .from("programs")
        .select(
          "id, name, level, discipline, tuition_amount, tuition_currency, duration_months, intake_months, university_id",
        )
        .in("university_id", uniIds)
        .eq("active", true)
        .limit(MAX_PROGRAM_RESULTS);
      
      if (selectedLevel !== "all") {
        progQuery = progQuery.eq("level", selectedLevel);
      }
      if (selectedDiscipline !== "all") {
        progQuery = progQuery.eq("discipline", selectedDiscipline);
      }
      if (maxFee) {
        progQuery = progQuery.lte("tuition_amount", parseFloat(maxFee));
      }
      // Also filter by program name if searching
      if (searchQuery) {
        progQuery = progQuery.ilike("name", `%${searchQuery}%`);
      }

      // Fetch programs and scholarships in parallel
      const [programsResult, scholarshipsResult] = await Promise.all([
        progQuery,
        supabase
          .from("scholarships")
          .select("id, name, amount_cents, currency, coverage_type, university_id, program_id")
          .in("university_id", uniIds)
          .eq("active", true)
          .limit(MAX_PROGRAM_RESULTS)
      ]);

      let programs: Program[] = [];

      if (programsResult.error) {
        const missingColumn =
          programsResult.error.code === "42703" ||
          programsResult.error.message.toLowerCase().includes("image_url");

        if (!missingColumn) throw programsResult.error;

        const fallbackQuery = supabase
          .from("programs")
          .select("id, name, level, discipline, tuition_amount, tuition_currency, duration_months, intake_months, university_id")
          .in("university_id", uniIds)
          .or("active.eq.true,active.is.null");

        const fallbackResult = await fallbackQuery;
        if (fallbackResult.error) throw fallbackResult.error;
        programs = (fallbackResult.data || []).map((p) => ({ 
          id: p.id,
          name: p.name,
          level: p.level,
          discipline: p.discipline,
          tuition_amount: p.tuition_amount,
          tuition_currency: p.tuition_currency,
          duration_months: p.duration_months,
          university_id: p.university_id,
          image_url: null 
        }));
      } else {
        const data = programsResult.data || [];
        programs = data.map((p: any) => ({ 
          id: p.id,
          name: p.name,
          level: p.level,
          discipline: p.discipline,
          tuition_amount: p.tuition_amount,
          tuition_currency: p.tuition_currency,
          duration_months: p.duration_months,
          university_id: p.university_id,
          image_url: null 
        }));
      }
      const scholarships = scholarshipsResult.data || [];

      // Merge results
      const merged: SearchResult[] = universities
        .map((uni) => ({
          university: uni,
          programs: programs.filter((p) => p.university_id === uni.id),
          scholarships: scholarships.filter((s) => s.university_id === uni.id),
          matchingCount: programs.filter((p) => p.university_id === uni.id).length,
        }))
        .filter(
          (r) =>
            r.programs.length > 0 &&
            (!onlyWithScholarships || r.scholarships.length > 0)
        )
        // Sort by number of matching programs (most relevant first)
        .sort((a, b) => b.programs.length - a.programs.length);

      setResults(merged);
      setSearchTotal(merged.reduce((sum, result) => sum + result.matchingCount, 0));
      setSearchUniversityTotal(merged.length);
      setSearchPage(page);
      setSearchParams(courseSearchParams({
        q: debouncedSearchTerm,
        university: selectedUniversity,
        country: selectedCountry,
        level: selectedLevel,
        intake: selectedIntake,
        discipline: selectedDiscipline, tuitionMax: maxFee, depositMax: maxDeposit,
        noApplicationFee, englishAlternative, scholarshipOnly: onlyWithScholarships, sort: sortBy,
        page,
      }));
    } catch (error) {
      console.error("Search error:", error);
      setValidationMessage(error instanceof Error ? error.message : "We could not validate this search. Please try again.");
      setResults([]);
    } finally {
      setLoading(false);
    }
  }, [debouncedSearchTerm, selectedUniversity, selectedCountry, selectedLevel, selectedDiscipline, maxFee, maxDeposit, noApplicationFee, englishAlternative, onlyWithScholarships, selectedIntake, sortBy, searchParams, setSearchParams]);

  // Auto-search when filters change
  useEffect(() => {
    // Skip the initial mount to avoid double-fetching
    if (isInitialMount.current) {
      isInitialMount.current = false;
      if (hasInitialQuery) {
        handleSearch(initialSearchPage.current);
      }
      return;
    }

    // Selecting a target intake alone should also switch to filtered search results.
    if (!hasSearched && selectedIntake === "all") return;

    handleSearch(1);
  }, [handleSearch, hasInitialQuery, hasSearched, selectedIntake]);

  useEffect(() => {
    const restoreScrollY = Number((location.state as any)?.restoreScrollY);
    if (!loading && Number.isFinite(restoreScrollY) && restoreScrollY > 0) {
      window.requestAnimationFrame(() => window.scrollTo({ top: restoreScrollY, behavior: "auto" }));
    }
  }, [loading, location.state]);

  return (
    <div className={containerClasses}>
      {showSEO && (
        <SEO
          title="Search Courses at Universities Abroad | UniDoxia"
          description="Search undergraduate and postgraduate courses at universities in the UK, Canada, USA, Europe and more, with fees, intakes and entry requirements."
          keywords="course search, find courses, study abroad programs, international programs, student recruitment, find a course, university courses"
        />
      )}
      <div className={contentWrapperClasses}>
        {shouldShowBackButton && (
          <BackButton
            variant="ghost"
            size="sm"
            fallback="/"
            wrapperClassName="mb-4"
          />
        )}
        <div className="mx-auto max-w-3xl space-y-3 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
            Find your study option
          </p>
          <h1 className={headingClass}>Search courses</h1>
          <p className={subheadingClass}>
            Search by subject, choose a destination and study level, then compare your options.
          </p>
        </div>

        <div className="space-y-6">
            <Card className="mx-auto max-w-5xl border-border/70 shadow-lg">
              <CardContent className="space-y-4 p-4 sm:p-6">
                <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)_minmax(0,1fr)_auto] lg:items-end">
                  <div>
                      <Label htmlFor="course-search">What do you want to study?</Label>
                    <div className="relative">
                      <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="course-search"
                        placeholder="Course or university"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className={cn("pl-9", searchTerm && "pr-9")}
                        aria-label="Search courses and programs"
                      />
                      {searchTerm && (
                        <button
                          type="button"
                          onClick={() => setSearchTerm("")}
                          className="absolute right-3 top-3 p-0.5 rounded-full hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
                          aria-label="Clear search"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </div>

                  <div>
                      <Label htmlFor="destination-country">Where?</Label>
                    <Select value={selectedCountry} onValueChange={setSelectedCountry}>
                        <SelectTrigger id="destination-country"><SelectValue placeholder={t("pages.universitySearch.filters.fields.country.placeholder")} /></SelectTrigger>
                      <SelectContent>
                          <SelectItem value="all">{t("pages.universitySearch.filters.fields.country.all")}</SelectItem>
                        {MAJOR_DESTINATION_COUNTRIES.map((c) => (
                          <SelectItem key={c} value={c}>{c}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                      <Label htmlFor="study-level">Study level</Label>
                    <Select value={selectedLevel} onValueChange={setSelectedLevel}>
                        <SelectTrigger id="study-level"><SelectValue placeholder={t("pages.universitySearch.filters.fields.programLevel.placeholder")} /></SelectTrigger>
                      <SelectContent>
                          <SelectItem value="all">{t("pages.universitySearch.filters.fields.programLevel.all")}</SelectItem>
                        {levels.map((l) => (
                          <SelectItem key={l} value={l}>{l}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <Button onClick={() => handleSearch(1)} size="lg" className="w-full lg:w-auto">
                    <Search className="mr-2 h-4 w-4" />Search
                  </Button>
                </div>

                <Collapsible open={showMoreFilters} onOpenChange={setShowMoreFilters}>
                  <div className="flex flex-wrap items-center justify-between gap-3 border-t pt-4">
                    <CollapsibleTrigger asChild>
                      <Button variant="ghost" size="sm" className="gap-2 px-0 hover:bg-transparent">
                        <SlidersHorizontal className="h-4 w-4" />
                        More filters
                        {optionalFilterCount > 0 && (
                          <Badge variant="secondary" className="ml-1">{optionalFilterCount}</Badge>
                        )}
                        <ChevronDown className={cn("h-4 w-4 transition-transform", showMoreFilters && "rotate-180")} />
                      </Button>
                    </CollapsibleTrigger>
                    {(hasSearched || optionalFilterCount > 0 || selectedCountry !== "all" || selectedLevel !== "all") && (
                      <Button variant="outline" size="sm" onClick={clearFilters}>Reset all filters</Button>
                    )}
                  </div>
                  <CollapsibleContent className="pt-4">
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                      <div>
                        <Label htmlFor="university-filter">University</Label>
                        <Popover open={universityFilterOpen} onOpenChange={setUniversityFilterOpen}>
                          <PopoverTrigger asChild>
                            <Button
                              id="university-filter"
                              variant="outline"
                              role="combobox"
                              aria-expanded={universityFilterOpen}
                              className="w-full justify-between px-3 font-normal"
                            >
                              <span className="truncate">
                                {selectedUniversity === "all"
                                  ? "All universities"
                                  : universities.find((university) => university.id === selectedUniversity)?.name || "Select university"}
                              </span>
                              <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                            </Button>
                          </PopoverTrigger>
                          <PopoverContent className="w-[var(--radix-popover-trigger-width)] p-0" align="start">
                            <Command>
                              <CommandInput placeholder="Search universities..." />
                              <CommandList>
                                <CommandEmpty>No university found.</CommandEmpty>
                                <CommandGroup>
                                  <CommandItem
                                    value="All universities"
                                    onSelect={() => {
                                      setSelectedUniversity("all");
                                      setUniversityFilterOpen(false);
                                    }}
                                  >
                                    <Check className={cn("mr-2 h-4 w-4", selectedUniversity === "all" ? "opacity-100" : "opacity-0")} />
                                    All universities
                                  </CommandItem>
                                  {universities.map((university) => (
                                    <CommandItem
                                      key={university.id}
                                      value={`${university.name} ${university.country}`}
                                      onSelect={() => {
                                        setSelectedUniversity(university.id);
                                        setUniversityFilterOpen(false);
                                      }}
                                    >
                                      <Check className={cn("mr-2 h-4 w-4", selectedUniversity === university.id ? "opacity-100" : "opacity-0")} />
                                      <span className="truncate">{university.name}</span>
                                      <span className="ml-auto pl-3 text-xs text-muted-foreground">{university.country}</span>
                                    </CommandItem>
                                  ))}
                                </CommandGroup>
                              </CommandList>
                            </Command>
                          </PopoverContent>
                        </Popover>
                      </div>
                      <div>
                        <Label>Subject</Label>
                        <Select value={selectedDiscipline} onValueChange={setSelectedDiscipline}>
                          <SelectTrigger><SelectValue placeholder="All subjects" /></SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">All subjects</SelectItem>
                            {disciplines.map((d) => <SelectItem key={d} value={d}>{d}</SelectItem>)}
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="maximum-fee">Maximum annual tuition</Label>
                        <Input
                          id="maximum-fee"
                          type="number"
                          inputMode="numeric"
                          placeholder="Any amount"
                          value={maxFee}
                          onChange={(e) => setMaxFee(e.target.value)}
                        />
                      </div>
                      <div>
                        <Label>Target intake</Label>
                        <Select value={selectedIntake} onValueChange={setSelectedIntake}>
                          <SelectTrigger><SelectValue placeholder="Any future intake" /></SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">Any future intake</SelectItem>
                            <SelectItem value="2027-01">January 2027</SelectItem>
                            <SelectItem value="2027-05">May 2027</SelectItem>
                            <SelectItem value="2027-09">September 2027</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="maximum-deposit">Maximum initial deposit</Label>
                        <Input id="maximum-deposit" type="number" inputMode="numeric" placeholder="Any amount" value={maxDeposit} onChange={(event) => setMaxDeposit(event.target.value)} />
                      </div>
                      <div className="flex items-center pt-6">
                        <Checkbox
                          id="scholarships"
                          checked={onlyWithScholarships}
                          onCheckedChange={(checked) => setOnlyWithScholarships(!!checked)}
                        />
                        <Label htmlFor="scholarships" className="ml-2">Scholarships available</Label>
                      </div>
                      <div className="flex items-center pt-6">
                        <Checkbox id="no-application-fee" checked={noApplicationFee} onCheckedChange={(checked) => setNoApplicationFee(!!checked)} />
                        <Label htmlFor="no-application-fee" className="ml-2">No application fee</Label>
                      </div>
                      <div className="flex items-center pt-6">
                        <Checkbox id="english-alternative" checked={englishAlternative} onCheckedChange={(checked) => setEnglishAlternative(!!checked)} />
                        <Label htmlFor="english-alternative" className="ml-2">IELTS alternative accepted</Label>
                      </div>
                    </div>
                  </CollapsibleContent>
                </Collapsible>
              </CardContent>
            </Card>

            {/* AppliedFilters component: renders the active course-search filter summary and removal controls. */}
            {activeFilters.length > 0 && (
              <section className="mx-auto max-w-5xl space-y-3" aria-labelledby="applied-filters-heading">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 id="applied-filters-heading" className="text-sm font-semibold">Applied filters ({activeFilters.length})</h2>
                  <Button variant="ghost" size="sm" onClick={clearFilters}>Reset all filters</Button>
                </div>
                <div className="flex flex-wrap gap-2" data-testid="applied-filters">
                  {activeFilters.map((filter) => (
                    <Badge key={filter.key} variant="secondary" className="h-auto max-w-full gap-1.5 whitespace-normal py-1.5 pl-3 pr-1.5 text-left">
                      <span className="min-w-0 break-words">{filter.label}</span>
                      <button type="button" onClick={() => removeFilter(filter.key)} className="shrink-0 rounded-full p-1 hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" aria-label={`Remove ${filter.label} filter`}>
                        <X className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </Badge>
                  ))}
                </div>
              </section>
            )}

            {validationMessage && (
              <div role={destinationUnavailable ? "status" : "alert"} aria-live={destinationUnavailable ? "polite" : "assertive"} className={cn("mx-auto max-w-5xl rounded-lg border p-4 text-sm", destinationUnavailable ? "border-border bg-muted/40" : "border-destructive/30 bg-destructive/5")}>
                <p className="font-semibold">{destinationUnavailable ? `No course listings for ${selectedCountry} yet` : "Please check your selected filters."}</p>
                <p className="mt-1 text-muted-foreground">{validationMessage}</p>
                {destinationUnavailable && <Link className="mt-3 inline-flex min-h-11 items-center font-medium text-primary underline underline-offset-4" to="/free-consultation">Ask about this destination</Link>}
              </div>
            )}

            {/* Results */}
            <div className="space-y-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <h2 className="text-2xl font-semibold">
                  {loading
                    ? t("pages.universitySearch.results.loading")
                    : hasSearched
                      ? `${displayedSearchTotal.toLocaleString("en-GB")} courses across ${displayedUniversityTotal} ${displayedUniversityTotal === 1 ? "university" : "universities"}`
                      : t("pages.universitySearch.results.startSearching", {
                        defaultValue: "Start searching to see universities and programs",
                      })}
                </h2>
                <div className="w-full sm:w-56">
                  <Label htmlFor="course-sort">Sort by</Label>
                  <Select value={sortBy} onValueChange={(value) => setSortBy(value as ComparisonSort)}>
                    <SelectTrigger id="course-sort"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="recommended">Recommended</SelectItem>
                      <SelectItem value="tuition">Lowest Tuition</SelectItem>
                      <SelectItem value="deposit">Lowest Deposit</SelectItem>
                      <SelectItem value="scholarship">Highest Scholarship</SelectItem>
                      <SelectItem value="intake">Next Available Intake</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {!hasSearched ? (
                <div className="space-y-6">
                  {/* Browse All Courses Section */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-xl font-semibold">{t("pages.universitySearch.browseCourses.title")}</h3>
                        <p className="text-sm text-muted-foreground">{t("pages.universitySearch.browseCourses.subtitle")}</p>
                      </div>
                    </div>
                    
                    {loadingCourses ? (
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                          <Card key={i} className="overflow-hidden">
                            <CardContent className="pt-6 pb-4 space-y-4">
                              <div className="flex items-start gap-3">
                                <Skeleton className="w-12 h-12 rounded-lg flex-shrink-0" />
                                <div className="flex-1 space-y-2">
                                  <Skeleton className="h-4 w-3/4" />
                                  <Skeleton className="h-3 w-1/2" />
                                </div>
                              </div>
                              <Skeleton className="h-6 w-full" />
                              <div className="flex gap-2">
                                <Skeleton className="h-5 w-20 rounded-full" />
                                <Skeleton className="h-5 w-24 rounded-full" />
                              </div>
                              <div className="space-y-2">
                                <Skeleton className="h-4 w-2/3" />
                                <Skeleton className="h-4 w-1/2" />
                                <Skeleton className="h-4 w-3/4" />
                              </div>
                              <Skeleton className="h-10 w-full rounded-md" />
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    ) : allCourses.length === 0 ? (
                      <Card>
                        <CardContent className="py-12 text-center text-muted-foreground">
                          {t("pages.universitySearch.browseCourses.noCourses")}
                        </CardContent>
                      </Card>
                    ) : (
                      <>
                        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                          {allCourses.map((course) => (
                            <CourseCard
                              key={course.id}
                              course={transformToCourseCardFormat(course)}
                              comparisonSelected={comparisonOptions.some((option) => option.programId === course.id)}
                              comparisonDisabled={comparisonOptions.length >= 4}
                              onComparisonToggle={toggleComparison}
                            />
                          ))}
                        </div>

                        {totalCoursePages > 1 && (
                          <div className="flex flex-col items-center gap-2 pt-6">
                            <div className="text-sm text-muted-foreground">
                              Showing {courseRangeStart} - {courseRangeEnd} of {totalCourses} courses
                            </div>
                            <Pagination>
                              <PaginationContent>
                                <PaginationItem>
                                  <PaginationPrevious
                                    href="#"
                                    aria-disabled={currentCoursePage === 1}
                                    tabIndex={currentCoursePage === 1 ? -1 : undefined}
                                    className={
                                      currentCoursePage === 1
                                        ? "pointer-events-none"
                                        : undefined
                                    }
                                    onClick={(e) => {
                                      e.preventDefault();
                                      handleCoursePageChange(currentCoursePage - 1);
                                    }}
                                  />
                                </PaginationItem>
                                {paginationRange.map((page) => (
                                  <PaginationItem key={page}>
                                    {typeof page === "number" ? (
                                      <PaginationLink
                                        href="#"
                                        isActive={page === currentCoursePage}
                                        onClick={(e) => {
                                          e.preventDefault();
                                          handleCoursePageChange(page);
                                        }}
                                      >
                                        {page}
                                      </PaginationLink>
                                    ) : (
                                      <PaginationEllipsis />
                                    )}
                                  </PaginationItem>
                                ))}
                                <PaginationItem>
                                  <PaginationNext
                                    href="#"
                                    aria-disabled={currentCoursePage === totalCoursePages}
                                    tabIndex={currentCoursePage === totalCoursePages ? -1 : undefined}
                                    className={
                                      currentCoursePage === totalCoursePages
                                        ? "pointer-events-none"
                                        : undefined
                                    }
                                    onClick={(e) => {
                                      e.preventDefault();
                                      handleCoursePageChange(currentCoursePage + 1);
                                    }}
                                  />
                                </PaginationItem>
                              </PaginationContent>
                            </Pagination>
                          </div>
                        )}
                      </>
                    )}
                  </div>
                </div>
              ) : loading ? (
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <Card key={i}>
                      <CardHeader>
                        <Skeleton className="h-8 w-64" />
                        <Skeleton className="h-4 w-32" />
                      </CardHeader>
                      <CardContent>
                        <Skeleton className="h-20 w-full" />
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : validationMessage ? null : displayedSearchTotal === 0 ? (
                <Card role="status" aria-live="polite">
                  <CardContent className="space-y-5 py-12 text-center">
                    <div className="space-y-2">
                      <h3 className="text-xl font-semibold text-foreground">No courses match all your selected filters.</h3>
                      <p className="mx-auto max-w-2xl text-muted-foreground">
                        Try removing one filter at a time, increasing your tuition or deposit limit, or expanding your destination. We only show alternatives calculated from available course data.
                      </p>
                    </div>
                    <Button onClick={clearFilters}>Reset all filters</Button>
                  </CardContent>
                </Card>
              ) : (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                    {visibleSearchCourses.map((course) => (
                      <CourseCard
                        key={course.id}
                        course={course}
                        comparisonSelected={comparisonOptions.some((option) => option.programId === course.id)}
                        comparisonDisabled={comparisonOptions.length >= 4}
                        onComparisonToggle={toggleComparison}
                      />
                    ))}
                  </div>

                  {searchTotalPages > 1 && (
                    <Pagination>
                      <PaginationContent>
                        <PaginationItem>
                          <PaginationPrevious
                            href="#"
                            aria-disabled={searchPage === 1}
                            tabIndex={searchPage === 1 ? -1 : undefined}
                            className={searchPage === 1 ? "pointer-events-none" : undefined}
                            onClick={(event) => {
                              event.preventDefault();
                              handleSearchPageChange(searchPage - 1);
                            }}
                          />
                        </PaginationItem>
                        <PaginationItem>
                          <span className="px-3 text-sm text-muted-foreground">
                            Page {searchPage} of {searchTotalPages}
                          </span>
                        </PaginationItem>
                        <PaginationItem>
                          <PaginationNext
                            href="#"
                            aria-disabled={searchPage === searchTotalPages}
                            tabIndex={searchPage === searchTotalPages ? -1 : undefined}
                            className={searchPage === searchTotalPages ? "pointer-events-none" : undefined}
                            onClick={(event) => {
                              event.preventDefault();
                              handleSearchPageChange(searchPage + 1);
                            }}
                          />
                        </PaginationItem>
                      </PaginationContent>
                    </Pagination>
                  )}
                </div>
              )}
            </div>
        </div>
      </div>
      {comparisonOptions.length > 0 && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t bg-background/95 p-3 shadow-2xl backdrop-blur supports-[backdrop-filter]:bg-background/85">
          <div className="mx-auto flex max-w-7xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-semibold">{comparisonOptions.length} of 4 programmes selected</p>
              <p className="text-sm text-muted-foreground">Select at least two programmes for a side-by-side comparison.</p>
            </div>
            <div className="flex gap-2">
              <Button variant="ghost" onClick={() => setComparisonOptions([])}>Clear</Button>
              <Button disabled={comparisonOptions.length < 2} onClick={() => { setComparisonOpen(true); void logAnalyticsEvent("comparison_opened", { source: "course_discovery", properties: { program_ids: comparisonOptions.map((option) => option.programId) } }); }}>Compare</Button>
            </div>
          </div>
        </div>
      )}
      <ProgramComparison
        options={comparisonOptions}
        open={comparisonOpen}
        onOpenChange={setComparisonOpen}
        onRemove={(programId) => setComparisonOptions((current) => current.filter((option) => option.programId !== programId))}
      />
    </div>
  );
}
