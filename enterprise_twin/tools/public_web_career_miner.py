"""Trusted Public Web Corporate, Active 6-Month JD & Verified Article Miner (`v3.0`).

Collects live, high-trust grounding evidence for ANY enterprise before Gemini synthesis:
  1. Strict Dynamic 6-Month Job Recency Window (computed live from UTC `now - 183 days`)
     across verified career portals & public ATS boards (Official Careers, LinkedIn Jobs,
     Workday, Greenhouse, Lever, Ashby, SmartRecruiters, Naukri, Indeed, Glassdoor).
  2. Real-time Public ATS JSON probes (Greenhouse & Lever) when available, extracting
     verbatim active job titles, internal departments, updated timestamps, direct URLs,
     and responsibility/ERP/WMS/TMS snippets.
  3. Well-documented Verified Articles & Official Process Sources (company official domains,
     annual/10-K/ESG reports, engineering blogs, WEF Lighthouse, Supply Chain Dive, Gartner,
     McKinsey, Reuters, HBR, official Cloud/ERP customer stories) with strict untrusted-domain
     rejection.
"""

from __future__ import annotations

from concurrent.futures import ThreadPoolExecutor, as_completed
from datetime import datetime, timedelta, timezone
import html
import json
import re
import socket
from typing import Any, Dict, List, Optional, Tuple
import urllib.parse
import urllib.request

_ORIG_GETADDRINFO = socket.getaddrinfo


def _ipv4_preferred_getaddrinfo(*args, **kwargs):
    res = _ORIG_GETADDRINFO(*args, **kwargs)
    v4 = [r for r in res if r[0] == socket.AF_INET]
    return v4 if v4 else res


socket.getaddrinfo = _ipv4_preferred_getaddrinfo

USER_AGENT = "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36"

TRUSTED_CAREER_DOMAINS = (
    "linkedin.com/jobs",
    "myworkdayjobs.com",
    "greenhouse.io",
    "lever.co",
    "ashbyhq.com",
    "smartrecruiters.com",
    "jobvite.com",
    "icims.com",
    "taleo.net",
    "successfactors.com",
    "eightfold.ai",
    "naukri.com",
    "indeed.com",
    "glassdoor.com",
    "glassdoor.co.in",
    "wellfound.com",
    "instahyre.com",
)

TRUSTED_PUBLICATION_DOMAINS = (
    "supplychaindive.com",
    "supplychainbrain.com",
    "supplychaindigital.com",
    "supplychain247.com",
    "inboundlogistics.com",
    "logisticsmgmt.com",
    "freightwaves.com",
    "dcvelocity.com",
    "retaildive.com",
    "modernretail.co",
    "ascm.org",
    "cscmp.org",
    "gartner.com",
    "mckinsey.com",
    "bcg.com",
    "bain.com",
    "deloitte.com",
    "pwc.com",
    "ey.com",
    "kpmg.com",
    "accenture.com",
    "weforum.org",
    "hbr.org",
    "sloanreview.mit.edu",
    "reuters.com",
    "bloomberg.com",
    "ft.com",
    "wsj.com",
    "indiatimes.com",
    "economictimes.indiatimes.com",
    "livemint.com",
    "moneycontrol.com",
    "business-standard.com",
    "thehindubusinessline.com",
    "inc42.com",
    "yourstory.com",
    "the-ken.com",
    "techcrunch.com",
    "cnbc.com",
    "forbes.com",
    "sec.gov",
    "bseindia.com",
    "nseindia.com",
    "cloud.google.com",
    "aws.amazon.com",
    "microsoft.com",
    "sap.com",
    "oracle.com",
    "kinaxis.com",
    "blueyonder.com",
    "manh.com",
    "o9solutions.com",
    "en.wikipedia.org",
    "wikipedia.org",
)

BLOCKED_UNTRUSTED_DOMAINS = (
    "quora.com",
    "reddit.com",
    "pinterest.",
    "slideshare.net",
    "scribd.com",
    "coursehero.",
    "chegg.",
    "studocu.",
    "ambitionbox.",
    "comparably.",
    "salary.com",
    "zippia.",
    "zoominfo.",
    "rocketreach.",
    "apollo.io",
    "zaubacorp.",
    "tofler.",
    "brainly.",
    "youtube.com",
    "tiktok.com",
    "facebook.com",
    "instagram.com",
    "x.com",
    "twitter.com",
)

SC_ROLE_KEYWORDS_RE = re.compile(
    r"\b(supply\s*chain|procurement|sourcing|purchasing|buyer|vendor|supplier|logistics|freight|"
    r"transportation|fleet|warehouse|warehousing|fulfillment|fulfilment|inventory|demand\s*plan|"
    r"supply\s*plan|s&op|ibp|manufacturing|production|plant|factory|operations|dark\s*store|pod|"
    r"distribution|dispatch|last\s*mile|mid\s*mile|linehaul|cold\s*chain|quality|qa|reverse|"
    r"returns|circular|sustainability|packaging|merchandising|replenishment|category\s*manager|"
    r"inventory\s*control|control\s*tower|network\s*design|capacity\s*plan|trade\s*marketing)\b",
    re.IGNORECASE,
)

KNOWN_SC_TOOLS = [
    ("SAP S/4HANA", re.compile(r"\bSAP\s*(?:S/?4\s*HANA|S4HANA|ECC)\b", re.I)),
    ("SAP IBP", re.compile(r"\bSAP\s*(?:IBP|APO)\b", re.I)),
    ("SAP EWM / WM", re.compile(r"\bSAP\s*(?:EWM|WM)\b", re.I)),
    ("SAP MM / SD", re.compile(r"\bSAP\s*(?:MM|SD|PP|TM)\b", re.I)),
    ("SAP Ariba", re.compile(r"\bAriba\b", re.I)),
    ("Oracle Fusion / NetSuite", re.compile(r"\bOracle\s*(?:Fusion|SCM|WMS|TMS|NetSuite|ERP)\b", re.I)),
    ("Kinaxis RapidResponse", re.compile(r"\bKinaxis\b", re.I)),
    ("Blue Yonder", re.compile(r"\b(?:Blue\s*Yonder|JDA)\b", re.I)),
    ("Manhattan WMS", re.compile(r"\bManhattan\s*(?:WMS|Active|Associates)\b", re.I)),
    ("o9 Solutions", re.compile(r"\bo9\s*(?:Solutions|Platform)?\b", re.I)),
    ("Coupa", re.compile(r"\bCoupa\b", re.I)),
    ("Anaplan", re.compile(r"\bAnaplan\b", re.I)),
    ("WMS / TMS / OMS", re.compile(r"\b(?:WMS|TMS|OMS|MES|ERP|DMS)\b")),
    ("BigQuery / Snowflake / SQL", re.compile(r"\b(?:BigQuery|Snowflake|Databricks|SQL|Python|OR-Tools)\b", re.I)),
]

_MONTH_MAP = {
    "jan": 1, "january": 1,
    "feb": 2, "february": 2,
    "mar": 3, "march": 3,
    "apr": 4, "april": 4,
    "may": 5,
    "jun": 6, "june": 6,
    "jul": 7, "july": 7,
    "aug": 8, "august": 8,
    "sep": 9, "sept": 9, "september": 9,
    "oct": 10, "october": 10,
    "nov": 11, "november": 11,
    "dec": 12, "december": 12,
}


def get_six_month_window(now: Optional[datetime] = None) -> Dict[str, Any]:
    """Computes the live 6-month lookback window dynamically from current UTC time."""
    cur = now or datetime.now(timezone.utc)
    if cur.tzinfo is None:
        cur = cur.replace(tzinfo=timezone.utc)
    cutoff = cur - timedelta(days=183)

    # Enumerate month-year labels within the 6-month window
    months: List[str] = []
    y, m = cutoff.year, cutoff.month
    while (y, m) <= (cur.year, cur.month):
        months.append(datetime(y, m, 1, tzinfo=timezone.utc).strftime("%b %Y"))
        m += 1
        if m > 12:
            m = 1
            y += 1

    years = sorted({str(cutoff.year), str(cur.year)})
    return {
        "now": cur,
        "cutoff_dt": cutoff,
        "today_iso": cur.strftime("%Y-%m-%d"),
        "cutoff_iso": cutoff.strftime("%Y-%m-%d"),
        "window_label": f"Active & Last 6 Months ({cutoff.strftime('%b %Y')} – {cur.strftime('%b %Y')})",
        "years": years,
        "months": months,
    }


def _http_text(url: str, timeout: float = 5.0) -> str:
    req = urllib.request.Request(
        url,
        headers={
            "User-Agent": USER_AGENT,
            "Accept-Language": "en-US,en;q=0.9",
            "Accept": "text/html,application/json;q=0.9,*/*;q=0.8",
        },
    )
    try:
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            return resp.read(600_000).decode("utf-8", errors="ignore")
    except Exception:
        return ""


def _clean_domain(domain_or_url: str) -> str:
    raw = (domain_or_url or "").strip().lower()
    if not raw:
        return ""
    if "://" in raw:
        parsed = urllib.parse.urlparse(raw)
        host = parsed.netloc.lower()
    else:
        host = raw.split("/")[0].lower()
    return re.sub(r"^www\.", "", host).strip()


def is_trusted_source_url(url: str, official_domain: str = "", source_domain_hint: str = "") -> Tuple[bool, str]:
    """Classifies whether a URL comes from an official, verified career/ATS, or trusted publication source."""
    u = (url or "").strip()
    if not u.startswith(("http://", "https://")):
        return False, "invalid"
    low = u.lower()
    if "technical_standard" in low:
        return False, "blocked"

    # For Google Search grounding redirect URLs, validate the actual source domain (`web.title`)!
    if "vertexaisearch.cloud.google.com/grounding-api-redirect" in low:
        hint = _clean_domain(source_domain_hint)
        if not hint:
            return True, "search_grounded"
        # Re-classify using the actual grounded source domain
        return is_trusted_source_url(f"https://{hint}/", official_domain=official_domain)

    host = _clean_domain(u)
    if not host:
        return False, "invalid"

    for bad in BLOCKED_UNTRUSTED_DOMAINS:
        if bad in host or bad in low:
            return False, "untrusted"

    off_dom = _clean_domain(official_domain)
    if off_dom and (host == off_dom or host.endswith(f".{off_dom}")):
        if any(k in low for k in ("/career", "/job", "careers.", "jobs.")):
            return True, "official_careers"
        return True, "official_company"

    for cdom in TRUSTED_CAREER_DOMAINS:
        cdom_host = cdom.split("/")[0]
        if cdom in low or host == cdom_host or host.endswith(f".{cdom_host}"):
            return True, "verified_ats_career"

    if host.startswith(("careers.", "jobs.")) or "/careers" in low or "/jobs/" in low:
        return True, "official_careers"

    for pdom in TRUSTED_PUBLICATION_DOMAINS:
        if host == pdom or host.endswith(f".{pdom}"):
            return True, "trusted_publication"

    # Official corporate investor/sustainability/annual-report/engineering domains (non-blocked)
    if any(
        tok in low
        for tok in (
            "annual-report",
            "annual_report",
            "annualreport",
            "investor",
            "sustainability",
            "supply-chain",
            "supply_chain",
            "operations",
            "engineering",
            "newsroom",
            "press-release",
            "/about",
        )
    ):
        return True, "verified_corporate_or_press"

    return False, "unverified"


def _detect_career_platform(url: str, official_domain: str = "") -> str:
    low = (url or "").lower()
    if "linkedin.com" in low:
        return "LinkedIn Jobs"
    if "myworkdayjobs.com" in low:
        return "Workday Careers"
    if "greenhouse.io" in low:
        return "Greenhouse ATS"
    if "lever.co" in low:
        return "Lever ATS"
    if "ashbyhq.com" in low:
        return "Ashby ATS"
    if "smartrecruiters.com" in low:
        return "SmartRecruiters"
    if "naukri.com" in low:
        return "Naukri"
    if "indeed.com" in low:
        return "Indeed"
    if "glassdoor." in low:
        return "Glassdoor"
    if "eightfold.ai" in low:
        return "Eightfold Careers"
    if "icims.com" in low or "taleo.net" in low or "successfactors.com" in low:
        return "Enterprise ATS"
    off = _clean_domain(official_domain)
    if off and off in low:
        return f"Official Careers ({off})"
    return "Official Career Portal"


def extract_tools_from_text(text: str) -> List[str]:
    """Extracts verified supply-chain ERP/WMS/TMS/APS tools actually cited in JD or article text."""
    found: List[str] = []
    for label, rx in KNOWN_SC_TOOLS:
        if rx.search(text or "") and label not in found:
            found.append(label)
    return found[:6]


def _is_recent_listing(text: str, max_age_months: int = 6, now: Optional[datetime] = None) -> bool:
    """Strictly filters out stale job listings older than `max_age_months` (default: 6 months)."""
    win = get_six_month_window(now)
    cutoff_dt: datetime = win["cutoff_dt"]
    low = (text or "").lower()
    if not low:
        return True

    # 1. Reject relative time strings older than `max_age_months`
    if re.search(r"\b\d+\s+years?\s+ago\b", low) or "a year ago" in low or "last year" in low:
        return False

    for m in re.finditer(r"\b(\d+)\s+months?\s+ago\b", low):
        if int(m.group(1)) > max_age_months:
            return False

    for m in re.finditer(r"\b(\d+)\s+weeks?\s+ago\b", low):
        if int(m.group(1)) > int(max_age_months * 4.4):
            return False

    for m in re.finditer(r"\b(\d+)\s+days?\s+ago\b", low):
        if int(m.group(1)) > int(max_age_months * 30.5):
            return False

    # 2. Check explicit ISO/numeric dates (YYYY-MM or YYYY/MM)
    explicit_dates: List[datetime] = []
    for m in re.finditer(r"\b(20[1-3]\d)[-/.](0?[1-9]|1[0-2])(?:[-/.](0?[1-9]|[12]\d|3[01]))?\b", low):
        yr, mo = int(m.group(1)), int(m.group(2))
        dy = int(m.group(3)) if m.group(3) else 15
        try:
            explicit_dates.append(datetime(yr, mo, min(dy, 28), tzinfo=timezone.utc))
        except ValueError:
            pass

    # 3. Check explicit "Month YYYY" / "DD Month YYYY" dates
    month_pat = r"\b(?:(\d{1,2})\s+)?(jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|jun(?:e)?|jul(?:y)?|aug(?:ust)?|sep(?:t|tember)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)\s*,?\s*(20[1-3]\d)\b"
    for m in re.finditer(month_pat, low):
        mo = _MONTH_MAP.get(m.group(2), 1)
        yr = int(m.group(3))
        dy = int(m.group(1)) if m.group(1) else 15
        try:
            explicit_dates.append(datetime(yr, mo, min(dy, 28), tzinfo=timezone.utc))
        except ValueError:
            pass

    if explicit_dates:
        # Pass only if the freshest explicit date in the posting/snippet is inside the lookback window
        newest = max(explicit_dates)
        return newest >= cutoff_dt

    # 4. If only bare years appear, reject when the newest year is strictly before cutoff year
    bare_years = [int(y) for y in re.findall(r"\b(20[1-3]\d)\b", low)]
    if bare_years and max(bare_years) < cutoff_dt.year:
        return False

    return True


def _extract_recency_label(text: str, now: Optional[datetime] = None) -> str:
    low = (text or "").lower()
    m_rel = re.search(r"\b(\d+\s+(?:hours?|days?|weeks?|months?)\s+ago|today|just\s+posted|actively\s+hiring)\b", low)
    if m_rel:
        return m_rel.group(1).strip().title()
    m_my = re.search(
        r"\b(jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|jun(?:e)?|jul(?:y)?|aug(?:ust)?|sep(?:t|tember)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)\s+(20[2-3]\d)\b",
        low,
    )
    if m_my:
        return f"{m_my.group(1)[:3].title()} {m_my.group(2)}"
    win = get_six_month_window(now)
    return f"Active / {win['window_label']}"


def _strip_html(raw: str) -> str:
    txt = html.unescape(raw or "")
    txt = re.sub(r"<(?:script|style)[^>]*>[\s\S]*?</(?:script|style)>", " ", txt, flags=re.I)
    txt = re.sub(r"<[^>]+>", " ", txt)
    return re.sub(r"\s+", " ", txt).strip()


def fetch_wikipedia_company_summary(company_name: str, division_name: str = "") -> Dict[str, Any]:
    """Fetches real corporate summary & article URL from English Wikipedia REST/Action API."""
    clean_co = (company_name or "").strip()
    if not clean_co:
        return {}
    queries = [f'"{clean_co}" (company OR corporation OR conglomerate OR Limited OR Inc)', f"{clean_co} company"]
    corp_markers = (
        "company", "corporation", "conglomerate", "multinational", "manufacturer",
        "retailer", "enterprise", "headquartered", "founded", "listed", "subsidiary",
        "bank", "pharmaceutical", "delivery", "commerce", "logistics",
    )
    for sq in queries:
        params = urllib.parse.urlencode({
            "action": "query",
            "list": "search",
            "srsearch": sq,
            "srlimit": "5",
            "format": "json",
        })
        raw = _http_text(f"https://en.wikipedia.org/w/api.php?{params}")
        if not raw:
            continue
        try:
            hits = ((json.loads(raw).get("query") or {}).get("search")) or []
        except Exception:
            hits = []
        for hit in hits:
            title = str(hit.get("title") or "").strip()
            if not title or "disambiguation" in title.lower():
                continue
            sum_url = f"https://en.wikipedia.org/api/rest_v1/page/summary/{urllib.parse.quote(title.replace(' ', '_'))}"
            sum_raw = _http_text(sum_url)
            if not sum_raw:
                continue
            try:
                data = json.loads(sum_raw)
                if data.get("type") == "disambiguation":
                    continue
                ext = (data.get("extract") or "").strip()
                desc = (data.get("description") or "").strip()
                combined_low = f"{title} {desc} {ext}".lower()
                if any(k in combined_low for k in corp_markers):
                    return {
                        "canonical_title": data.get("title", clean_co),
                        "extract": ext,
                        "description": desc,
                        "page_url": ((data.get("content_urls") or {}).get("desktop") or {}).get("page", ""),
                    }
            except Exception:
                continue
    return {}


def _candidate_ats_slugs(company_name: str, official_domain: str = "") -> List[str]:
    """Derives clean candidate ATS board slugs (e.g. 'swiggy', 'doordash', 'instacart')."""
    slugs: List[str] = []
    raw_base = re.sub(
        r"\b(limited|ltd|inc|corp|corporation|pvt|private|plc|llc|group|holdings|technologies|internet|india)\b",
        "",
        (company_name or "").lower(),
    )
    compact = re.sub(r"[^a-z0-9]+", "", raw_base).strip()
    dashed = re.sub(r"[^a-z0-9]+", "-", raw_base).strip("-")
    for s in (compact, dashed):
        if s and len(s) >= 2 and s not in slugs:
            slugs.append(s)
    off = _clean_domain(official_domain)
    if off:
        root = off.split(".")[0]
        if root and len(root) >= 2 and root not in slugs:
            slugs.append(root)
    return slugs[:3]


def probe_public_ats_jobs(
    company_name: str,
    official_domain: str = "",
    max_age_months: int = 6,
) -> List[Dict[str, str]]:
    """Queries public read-only Greenhouse & Lever JSON job boards for active / <=6-month Supply Chain JDs."""
    win = get_six_month_window()
    cutoff_dt: datetime = win["cutoff_dt"]
    slugs = _candidate_ats_slugs(company_name, official_domain)
    if not slugs:
        return []

    found: List[Dict[str, str]] = []

    def _probe_greenhouse(slug: str) -> List[Dict[str, str]]:
        raw = _http_text(f"https://boards-api.greenhouse.io/v1/boards/{slug}/jobs?content=true", timeout=3.5)
        if not raw or not raw.startswith("{"):
            return []
        try:
            jobs = (json.loads(raw).get("jobs")) or []
        except Exception:
            return []
        out: List[Dict[str, str]] = []
        for j in jobs:
            title = str(j.get("title") or "").strip()
            depts = ", ".join(d.get("name", "") for d in (j.get("departments") or []) if d.get("name"))
            if not title or not SC_ROLE_KEYWORDS_RE.search(f"{title} {depts}"):
                continue
            upd = str(j.get("updated_at") or j.get("first_published") or "")
            posted_lbl = "Active on Greenhouse ATS"
            if upd:
                try:
                    dt = datetime.fromisoformat(upd.replace("Z", "+00:00"))
                    if dt < cutoff_dt:
                        continue
                    posted_lbl = f"Updated {dt.strftime('%b %Y')}"
                except Exception:
                    pass
            content_txt = _strip_html(j.get("content") or "")
            tools = extract_tools_from_text(content_txt)
            out.append({
                "job_title": title[:115],
                "internal_org_unit": (depts or "Supply Chain & Operations")[:120],
                "url": str(j.get("absolute_url") or ""),
                "snippet": content_txt[:420] or f"Active role in {depts or 'Operations'} at {company_name}.",
                "source_platform": "Greenhouse ATS",
                "posted_recency": posted_lbl,
                "tools_mentioned": ", ".join(tools),
            })
            if len(out) >= 10:
                break
        return out

    def _probe_lever(slug: str) -> List[Dict[str, str]]:
        raw = _http_text(f"https://api.lever.co/v0/postings/{slug}?mode=json", timeout=3.5)
        if not raw or not raw.startswith("["):
            return []
        try:
            jobs = json.loads(raw) or []
        except Exception:
            return []
        out: List[Dict[str, str]] = []
        for j in jobs:
            title = str(j.get("text") or "").strip()
            cats = j.get("categories") or {}
            dept = str(cats.get("department") or cats.get("team") or "").strip()
            if not title or not SC_ROLE_KEYWORDS_RE.search(f"{title} {dept}"):
                continue
            created_ms = j.get("createdAt")
            posted_lbl = "Active on Lever ATS"
            if isinstance(created_ms, (int, float)) and created_ms > 0:
                dt = datetime.fromtimestamp(created_ms / 1000.0, tz=timezone.utc)
                if dt < cutoff_dt:
                    continue
                posted_lbl = f"Posted {dt.strftime('%b %Y')}"
            desc_plain = str(j.get("descriptionPlain") or _strip_html(j.get("description") or ""))
            lists_txt = " ".join(
                _strip_html(li.get("content") or "")
                for li in (j.get("lists") or [])[:2]
            )
            combined = re.sub(r"\s+", " ", f"{desc_plain} {lists_txt}").strip()
            tools = extract_tools_from_text(combined)
            out.append({
                "job_title": title[:115],
                "internal_org_unit": (dept or "Supply Chain & Operations")[:120],
                "url": str(j.get("hostedUrl") or ""),
                "snippet": combined[:420] or f"Active role in {dept or 'Operations'} at {company_name}.",
                "source_platform": "Lever ATS",
                "posted_recency": posted_lbl,
                "tools_mentioned": ", ".join(tools),
            })
            if len(out) >= 10:
                break
        return out

    with ThreadPoolExecutor(max_workers=4) as pool:
        futs = []
        for s in slugs[:2]:
            futs.append(pool.submit(_probe_greenhouse, s))
            futs.append(pool.submit(_probe_lever, s))
        for fut in as_completed(futs):
            try:
                items = fut.result() or []
                for it in items:
                    if it.get("url") and not any(x["url"] == it["url"] for x in found):
                        found.append(it)
            except Exception:
                continue

    return found[:12]


def _parse_ddg_blocks(page: str) -> List[Tuple[str, str, str]]:
    """Extracts `(url, title, snippet)` tuples from DuckDuckGo HTML search results."""
    blocks = re.findall(
        r'<a[^>]*class="result__a"[^>]*href="([^"]+)"[^>]*>(.*?)</a>.*?'
        r'(?:<a[^>]*class="result__snippet"[^>]*>(.*?)</a>|<div[^>]*class="result__snippet"[^>]*>(.*?)</div>)',
        page or "",
        flags=re.IGNORECASE | re.DOTALL,
    )
    out: List[Tuple[str, str, str]] = []
    for raw_href, raw_title, snip1, snip2 in blocks:
        url = html.unescape(raw_href)
        m_uddg = re.search(r"uddg=([^&]+)", url)
        if m_uddg:
            url = urllib.parse.unquote(m_uddg.group(1))
        if not url.startswith("http"):
            continue
        title = _strip_html(raw_title)
        snippet = _strip_html(snip1 or snip2 or "")
        out.append((url, title, snippet))
    return out


def search_public_career_titles(
    company_name: str,
    division_name: str = "",
    max_age_months: int = 6,
) -> List[str]:
    """Extracts real, active / last-6-months supply chain job titles across trusted career portals & ATS."""
    win = get_six_month_window()
    yr_filter = " OR ".join(f'"{y}"' for y in win["years"])
    q = (
        f'"{company_name}" {division_name} '
        f'("Supply Chain" OR "Procurement" OR "Logistics" OR "Demand Planning" OR "Manufacturing" OR "Warehouse" OR "Fulfillment" OR "Sourcing") '
        f'(site:linkedin.com/jobs OR site:naukri.com OR site:indeed.com OR site:glassdoor.com '
        f'OR site:myworkdayjobs.com OR site:greenhouse.io OR site:lever.co OR site:smartrecruiters.com OR careers) '
        f'({yr_filter} OR "days ago" OR "weeks ago" OR "months ago" OR "actively hiring")'
    )
    ddg_url = f"https://html.duckduckgo.com/html/?q={urllib.parse.quote(q)}"
    page = _http_text(ddg_url, timeout=6.0)
    if not page:
        return []

    discovered: List[str] = []
    role_kw = re.compile(
        r"\b(Manager|Director|Head|VP|Vice President|Lead|Executive|Officer|Planner|Controller|Engineer|Supervisor|Buyer|Specialist|Coordinator|Analyst)\b",
        re.IGNORECASE,
    )
    for url, raw_title, snippet in _parse_ddg_blocks(page):
        ok, _ = is_trusted_source_url(url)
        if not ok:
            continue
        if not _is_recent_listing(f"{raw_title} {snippet} {url}", max_age_months=max_age_months):
            continue
        clean = re.split(
            r"\s+[\-\|\–]\s+(?:LinkedIn|Naukri|Glassdoor|Indeed|Workday|Greenhouse|Lever|SmartRecruiters|Jobs|Careers)",
            raw_title,
            flags=re.IGNORECASE,
        )[0].strip()
        clean = re.sub(r"^.*?hiring\s+", "", clean, flags=re.IGNORECASE)
        clean = re.sub(r"\s+in\s+[A-Z][a-zA-Z\s,]+$", "", clean).strip()
        if 10 <= len(clean) <= 86 and role_kw.search(clean) and clean not in discovered:
            discovered.append(clean)
        if len(discovered) >= 14:
            break
    return discovered


def mine_public_job_descriptions(
    company_name: str,
    division_name: str = "",
    official_domain: str = "",
    max_age_months: int = 6,
) -> List[Dict[str, str]]:
    """Extracts active / last-6-months Supply Chain JDs, verified URLs, tools, and process clues across trusted portals."""
    win = get_six_month_window()
    yr_filter = " OR ".join(f'"{y}"' for y in win["years"])
    recent_months_sample = " OR ".join(f'"{m}"' for m in win["months"][-4:])

    queries = [
        (
            f'"{company_name}" {division_name} '
            f'("Supply Chain" OR "Procurement" OR "Logistics" OR "Planning" OR "Fulfillment" OR "Warehouse" OR "Manufacturing" OR "Distribution") '
            f'("Responsibilities" OR "SAP" OR "Kinaxis" OR "Blue Yonder" OR "WMS" OR "TMS" OR "S&OP" OR "OTIF" OR "Inventory") '
            f'(site:linkedin.com/jobs OR site:myworkdayjobs.com OR site:greenhouse.io OR site:lever.co '
            f'OR site:smartrecruiters.com OR site:naukri.com OR site:indeed.com OR site:glassdoor.com OR careers) '
            f'({recent_months_sample} OR {yr_filter} OR "days ago" OR "weeks ago")'
        ),
        (
            f'"{company_name}" {division_name} '
            f'("Supply Chain" OR "Operations" OR "Procurement" OR "Logistics" OR "Dark Store" OR "Plant") '
            f'(site:myworkdayjobs.com OR site:greenhouse.io OR site:lever.co OR site:smartrecruiters.com '
            f'OR site:eightfold.ai OR "careers." OR "/careers/")'
        ),
    ]

    results: List[Dict[str, str]] = []
    seen_urls: set[str] = set()

    # 1. Start with real direct ATS postings (Greenhouse / Lever) if present
    for ats_item in probe_public_ats_jobs(company_name, official_domain=official_domain, max_age_months=max_age_months):
        u = ats_item.get("url", "")
        if u and u not in seen_urls:
            seen_urls.add(u)
            results.append(ats_item)

    # 2. Augment with trusted career-portal 6-month search hits
    for q in queries:
        ddg_url = f"https://html.duckduckgo.com/html/?q={urllib.parse.quote(q)}"
        page = _http_text(ddg_url, timeout=6.0)
        if not page:
            continue
        for url, raw_title, snippet in _parse_ddg_blocks(page):
            if url in seen_urls:
                continue
            trusted, cat = is_trusted_source_url(url, official_domain=official_domain)
            if not trusted or cat not in ("verified_ats_career", "official_careers", "official_company"):
                continue
            if not _is_recent_listing(f"{raw_title} {snippet} {url}", max_age_months=max_age_months):
                continue
            title = re.split(
                r"\s+[\-\|\–]\s+(?:LinkedIn|Naukri|Glassdoor|Indeed|Workday|Greenhouse|Lever|SmartRecruiters|Jobs|Careers)",
                raw_title,
                flags=re.IGNORECASE,
            )[0].strip()
            if title and len(snippet) >= 25:
                seen_urls.add(url)
                tools = extract_tools_from_text(f"{title} {snippet}")
                results.append({
                    "job_title": title[:115],
                    "internal_org_unit": division_name or "Supply Chain & Operations",
                    "url": url,
                    "snippet": snippet[:400],
                    "source_platform": _detect_career_platform(url, official_domain),
                    "posted_recency": _extract_recency_label(f"{raw_title} {snippet}"),
                    "tools_mentioned": ", ".join(tools),
                })
            if len(results) >= 16:
                return results
    return results


def mine_verified_supply_chain_articles(
    company_name: str,
    division_name: str = "",
    official_domain: str = "",
) -> List[Dict[str, str]]:
    """Mines official company websites, annual reports, engineering blogs & trusted supply-chain process articles."""
    queries = [
        (
            f'"{company_name}" {division_name} '
            f'("supply chain" OR "fulfillment" OR "manufacturing" OR "logistics" OR "procurement" OR "warehousing") '
            f'("annual report" OR "operations" OR "architecture" OR "how it works" OR "case study" OR "engineering blog" OR "sustainability")'
        ),
        (
            f'"{company_name}" {division_name} ("supply chain" OR "logistics" OR "operations" OR "fulfillment") '
            f'(site:supplychaindive.com OR site:weforum.org OR site:mckinsey.com OR site:gartner.com '
            f'OR site:reuters.com OR site:economictimes.indiatimes.com OR site:livemint.com '
            f'OR site:cloud.google.com OR site:aws.amazon.com OR site:sap.com OR site:hbr.org)'
        ),
    ]
    articles: List[Dict[str, str]] = []
    seen_urls: set[str] = set()

    for q in queries:
        ddg_url = f"https://html.duckduckgo.com/html/?q={urllib.parse.quote(q)}"
        page = _http_text(ddg_url, timeout=6.0)
        if not page:
            continue
        for url, title, snippet in _parse_ddg_blocks(page):
            if url in seen_urls:
                continue
            trusted, cat = is_trusted_source_url(url, official_domain=official_domain)
            if not trusted or cat in ("verified_ats_career",):
                continue
            if title and len(snippet) >= 25:
                seen_urls.add(url)
                articles.append({
                    "title": title[:115],
                    "url": url,
                    "snippet": snippet[:360],
                    "source_tier": cat,
                    "tools_mentioned": ", ".join(extract_tools_from_text(f"{title} {snippet}")),
                })
            if len(articles) >= 10:
                return articles
    return articles


def mine_official_company_sources(
    company_name: str,
    division_name: str = "",
    official_domain: str = "",
) -> List[Dict[str, str]]:
    """Backward-compatible wrapper returning verified official company disclosures & supply chain articles."""
    return mine_verified_supply_chain_articles(
        company_name=company_name,
        division_name=division_name,
        official_domain=official_domain,
    )
