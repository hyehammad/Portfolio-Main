import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";
import type { ProjectVisual } from "@/data/profile";

/**
 * Animated, code-drawn visuals for projects that have no public live site
 * (lab work and research). They are illustrative recreations, and labelled so.
 */
export function ProjectVisualFrame({ visual }: { visual: ProjectVisual }) {
  const map: Record<ProjectVisual, { title: string; body: ReactNode }> = {
    "msf-terminal": { title: "kali@lab: ~/metasploitable2", body: <MsfTerminal /> },
    "ctf-board": { title: "bulcathon · ctfd scoreboard", body: <CtfBoard /> },
    "osint-search": { title: "shodan · search results", body: <OsintSearch /> },
  };
  const { title, body } = map[visual];
  return (
    <div>
      <div className="media-frame border border-white/10 bg-[#0d0b0a] shadow-2xl shadow-black/40 overflow-hidden">
        <div className="flex items-center gap-3 px-3 py-2 border-b border-white/10 bg-white/[0.03]">
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/70" />
          </div>
          <span className="flex-1 truncate text-center font-mono text-[10px] text-muted-foreground">{title}</span>
        </div>
        <div className="relative aspect-[16/10] overflow-hidden">{body}</div>
      </div>
      <p className="mt-3 text-[11px] uppercase tracking-[0.2em] text-muted-foreground/70">
        Illustrative recreation · isolated lab / public data
      </p>
    </div>
  );
}

/* ---------- Metasploitable terminal: lines type in when scrolled into view ---------- */

type Line = { t: string; c?: string };
const msfLines: Line[] = [
  { t: "$ nmap -sV 192.168.56.101", c: "text-ivory" },
  { t: "PORT     STATE SERVICE     VERSION", c: "text-muted-foreground" },
  { t: "21/tcp   open  ftp         vsftpd 2.3.4", c: "text-[#9fe870]" },
  { t: "139/tcp  open  netbios-ssn Samba 3.0.20", c: "text-[#9fe870]" },
  { t: "6667/tcp open  irc         UnrealIRCd 3.2.8.1", c: "text-[#9fe870]" },
  { t: "$ msfconsole -q", c: "text-ivory" },
  { t: "msf6 > use exploit/unix/ftp/vsftpd_234_backdoor", c: "text-primary" },
  { t: "msf6 exploit(vsftpd_234_backdoor) > run", c: "text-primary" },
  { t: "[*] CVE-2011-2523 · backdoor triggered", c: "text-sky-300" },
  { t: "[+] Command shell session 1 opened", c: "text-[#9fe870]" },
  { t: "uid=0(root) gid=0(root)", c: "text-ivory" },
  { t: "[i] logged → remediation: upgrade vsftpd, close 21/tcp", c: "text-muted-foreground" },
];

function MsfTerminal() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return setCount(msfLines.length);
    const id = setInterval(() => {
      setCount((n) => {
        if (n >= msfLines.length) {
          clearInterval(id);
          return n;
        }
        return n + 1;
      });
    }, 260);
    return () => clearInterval(id);
  }, [inView]);

  return (
    <div ref={ref} className="absolute inset-0 p-4 md:p-5 font-mono text-[10px] sm:text-[11px] leading-[1.7] overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(159,232,112,0.07),transparent_60%)] pointer-events-none" />
      {msfLines.slice(0, count).map((l, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, x: -6 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.2 }}
          className={`whitespace-pre truncate ${l.c ?? ""}`}
        >
          {l.t}
        </motion.div>
      ))}
      <span className="inline-block w-2 h-3.5 bg-[#9fe870] align-middle animate-pulse" />
    </div>
  );
}

/* ---------- CTF scoreboard ---------- */

const categories = [
  { name: "Web", solved: 7, total: 9 },
  { name: "Crypto", solved: 5, total: 8 },
  { name: "Forensics", solved: 6, total: 7 },
  { name: "Reversing", solved: 3, total: 6 },
];
const teams = [
  { name: "null_pointers", pts: 4250 },
  { name: "root_access", pts: 3980 },
  { name: "0xBahria", pts: 3610 },
  { name: "packet_sniffers", pts: 3120 },
];

function CtfBoard() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const max = teams[0].pts;
  return (
    <div ref={ref} className="absolute inset-0 p-4 md:p-5 grid grid-cols-5 gap-4 text-[10px] sm:text-[11px]">
      <div className="col-span-2 space-y-3">
        <p className="font-mono uppercase tracking-widest text-muted-foreground">Challenges</p>
        {categories.map((c, i) => (
          <div key={c.name}>
            <div className="flex justify-between text-ivory/90 mb-1">
              <span>{c.name}</span>
              <span className="font-mono text-primary">
                {c.solved}/{c.total}
              </span>
            </div>
            <div className="h-1.5 bg-white/10 overflow-hidden">
              <motion.div
                className="h-full bg-primary"
                initial={{ width: 0 }}
                animate={inView ? { width: `${(c.solved / c.total) * 100}%` } : {}}
                transition={{ duration: 1, delay: 0.15 * i, ease: "easeOut" }}
              />
            </div>
          </div>
        ))}
        <div className="pt-2 font-mono text-[#9fe870] truncate">{"flag{w3lc0me_t0_bulc4th0n}"}</div>
      </div>
      <div className="col-span-3">
        <p className="font-mono uppercase tracking-widest text-muted-foreground mb-3">Live leaderboard</p>
        <div className="space-y-2.5">
          {teams.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, x: 12 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.3 + i * 0.12 }}
              className="flex items-center gap-3"
            >
              <span className={`font-mono w-5 ${i === 0 ? "text-primary" : "text-muted-foreground"}`}>#{i + 1}</span>
              <div className="flex-1">
                <div className="flex justify-between text-ivory/90">
                  <span className="truncate">{t.name}</span>
                  <span className="font-mono">{t.pts}</span>
                </div>
                <div className="mt-1 h-1 bg-white/5">
                  <motion.div
                    className={i === 0 ? "h-full bg-primary" : "h-full bg-ivory/30"}
                    initial={{ width: 0 }}
                    animate={inView ? { width: `${(t.pts / max) * 100}%` } : {}}
                    transition={{ duration: 1.1, delay: 0.4 + i * 0.12, ease: "easeOut" }}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------- OSINT / Shodan search ---------- */

const hosts = [
  { ip: "185.xxx.xxx.14", city: "Copenhagen", banner: "HTTP/1.1 200 OK · HELO Plus" },
  { ip: "93.xxx.xxx.201", city: "Aarhus", banner: "HTTP/1.1 200 OK · HELO Plus" },
  { ip: "62.xxx.xxx.77", city: "Odense", banner: "HTTP/1.1 200 OK · HELO Plus" },
];

function OsintSearch() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <div ref={ref} className="absolute inset-0 p-4 md:p-5 text-[10px] sm:text-[11px]">
      <div className="flex items-center gap-2 border border-white/15 bg-white/[0.04] px-3 py-2 font-mono text-ivory">
        <span className="text-primary">⌕</span>
        <span className="truncate">"HELO" country:DK port:80</span>
      </div>
      <div className="mt-3 flex items-center justify-between text-muted-foreground font-mono">
        <span>Results · filtered by geo + banner</span>
        <span className="text-primary">port 80 · open</span>
      </div>
      <div className="mt-2 space-y-2">
        {hosts.map((h, i) => (
          <motion.div
            key={h.ip}
            initial={{ opacity: 0, y: 8 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 + i * 0.18 }}
            className="border border-white/10 bg-white/[0.02] px-3 py-2"
          >
            <div className="flex justify-between">
              <span className="font-mono text-sky-300">{h.ip}</span>
              <span className="text-muted-foreground">{h.city}, DK</span>
            </div>
            <div className="mt-1 flex justify-between gap-3">
              <span className="font-mono text-ivory/70 truncate">{h.banner}</span>
              <span className="shrink-0 text-[9px] uppercase tracking-widest text-red-300/90 border border-red-300/30 px-1.5">
                no auth
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
