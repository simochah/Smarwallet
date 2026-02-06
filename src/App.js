import React, { useState, useEffect, useRef, useMemo } from "react";
import { initializeApp } from "firebase/app";
import {
  getAuth,
  signInAnonymously,
  onAuthStateChanged,
  signInWithCustomToken,
} from "firebase/auth";
import {
  getFirestore,
  collection,
  addDoc,
  updateDoc,
  setDoc,
  onSnapshot,
  serverTimestamp,
  deleteDoc,
  doc,
  Timestamp,
} from "firebase/firestore";
import {
  Mic,
  StopCircle,
  Briefcase,
  User,
  Trash2,
  Plus,
  ArrowUpCircle,
  ArrowDownCircle,
  Wallet,
  CalendarDays,
  Scissors,
  AlertTriangle,
  Pencil,
  ChevronLeft,
  ChevronRight,
  Download,
  Target,
  PieChart,
  Sparkles,
  Camera,
  Loader2,
  BrainCircuit,
  X,
  Settings,
  TrendingUp,
  Tag,
  CheckCircle2,
  Info,
  FileSpreadsheet,
  CalendarRange,
  StickyNote,
  Trophy,
  Quote,
  PiggyBank,
  TrendingDown,
  Percent,
  Coins,
  BarChart2,
  ListFilter,
  AlertOctagon,
  Landmark,
  Wallet2,
  Flame,
  HelpCircle,
  Rocket,
  Heart,
  ShieldCheck,
  Frown,
  Calculator,
  Lightbulb,
  Zap,
  Key,
  ShieldAlert,
} from "lucide-react";
import {
  PieChart as RePie,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  CartesianGrid,
} from "recharts";

const firebaseConfig = {
  apiKey: "AIzaSyCE05WaPAz8f2AQ1hiX1eIVmTCFxAPmOgU",
  authDomain: "smartwallet-5b1f1.firebaseapp.com",
  projectId: "smartwallet-5b1f1",
  storageBucket: "smartwallet-5b1f1.firebasestorage.app",
  messagingSenderId: "619536783586",
  appId: "1:619536783586:web:e38523a6b6120c616066bb",
  measurementId: "G-4YLYN3DVVS",
};
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const appId = "smartwallet-app";
const DEFAULT_API_KEY = "AIzaSyAM6W3PRRMJnHFiC_lmSlmVoL-5YEgD49I";
const GEMINI_MODEL = "gemini-2.0-flash-lite";

const WEALTH_QUOTES = [
  {
    text: "Dépensez sans compter pour ce que vous aimez, mais coupez impitoyablement sur ce que vous détestez.",
    author: "Ramit Sethi",
  },
  {
    text: "L'épargne n'est pas une punition. C'est le prix de votre liberté future.",
    author: "Ramit Sethi",
  },
  {
    text: "Arrêtez de poser des questions à 3€ et commencez à poser des questions à 30 000€.",
    author: "Ramit Sethi",
  },
  {
    text: "Il y a une limite à ce que vous pouvez économiser, mais aucune limite à ce que vous pouvez gagner.",
    author: "Ramit Sethi",
  },
  {
    text: "L'automatisation est plus puissante que la volonté.",
    author: "Ramit Sethi",
  },
  {
    text: "Votre banque ne devrait pas être un lieu de stockage, mais un hub de distribution automatique.",
    author: "Ramit Sethi",
  },
  {
    text: "Être riche, ce n'est pas seulement l'argent. C'est pouvoir aller chercher vos enfants à l'école.",
    author: "Ramit Sethi",
  },
  {
    text: "Les pauvres travaillent pour l'argent. Les riches font travailler l'argent pour eux.",
    author: "Robert Kiyosaki",
  },
  {
    text: "Un actif met de l'argent dans votre poche. Un passif en sort.",
    author: "Robert Kiyosaki",
  },
  {
    text: "La peur de perdre est ce qui garde les gens pauvres.",
    author: "Robert Kiyosaki",
  },
  {
    text: "Votre plus grand actif est votre esprit. Investissez d'abord là-dedans.",
    author: "Robert Kiyosaki",
  },
  { text: "Payez-vous en premier.", author: "G.S. Clason" },
  {
    text: "L'or fuit l'homme qui le force dans des gains impossibles.",
    author: "G.S. Clason",
  },
  {
    text: "L'opportunité ne perd pas de temps avec ceux qui ne sont pas préparés.",
    author: "G.S. Clason",
  },
  {
    text: "La richesse, c'est ce que vous ne voyez pas. L'argent non dépensé.",
    author: "Morgan Housel",
  },
  {
    text: "Gérer son argent, c'est gérer ses émotions.",
    author: "Morgan Housel",
  },
  {
    text: "Si vous ne trouvez pas un moyen de gagner de l'argent en dormant, vous travaillerez jusqu'à votre mort.",
    author: "Warren Buffett",
  },
  {
    text: "N'épargnez pas ce qu'il reste après avoir dépensé, mais dépensez ce qu'il reste après avoir épargné.",
    author: "Warren Buffett",
  },
  {
    text: "Le risque vient de ne pas savoir ce que l'on fait.",
    author: "Warren Buffett",
  },
  {
    text: "Soyez craintif quand les autres sont avides.",
    author: "Warren Buffett",
  },
  {
    text: "L'argent est un outil de liberté, pas de statut social.",
    author: "Naval Ravikant",
  },
  {
    text: "Ne jouez pas à des jeux de statut. Jouez à des jeux de richesse.",
    author: "Naval Ravikant",
  },
  {
    text: "L'intérêt composé est la huitième merveille du monde.",
    author: "Albert Einstein",
  },
  {
    text: "Le meilleur moment pour planter un arbre était il y a 20 ans. Le deuxième est maintenant.",
    author: "Proverbe Chinois",
  },
  {
    text: "Ne sacrifiez pas ce que vous voulez le plus pour ce que vous voulez maintenant.",
    author: "Abraham Lincoln",
  },
  {
    text: "La discipline est le pont entre les objectifs et l'accomplissement.",
    author: "Jim Rohn",
  },
  {
    text: "Si vous achetez des choses dont vous n'avez pas besoin, bientôt vous vendrez celles dont vous avez besoin.",
    author: "Warren Buffett",
  },
  {
    text: "Investir en soi-même rapporte toujours le meilleur intérêt.",
    author: "Benjamin Franklin",
  },
];

const formatCurrency = (amount) =>
  new Intl.NumberFormat("fr-MA", {
    style: "currency",
    currency: "MAD",
    maximumFractionDigits: 0,
  }).format(Number(amount) || 0);

const stringToColor = (str) => {
  if (!str) return "#94a3b8";
  let hash = 0;
  const n = str.trim().toLowerCase();
  for (let i = 0; i < n.length; i++)
    hash = n.charCodeAt(i) + ((hash << 5) - hash);
  const p = [
    "#3b82f6",
    "#ef4444",
    "#10b981",
    "#f59e0b",
    "#8b5cf6",
    "#ec4899",
    "#06b6d4",
    "#84cc16",
    "#f97316",
    "#6366f1",
    "#14b8a6",
    "#d946ef",
    "#eab308",
    "#a855f7",
    "#f43f5e",
    "#0ea5e9",
    "#22c55e",
    "#64748b",
  ];
  return p[Math.abs(hash) % p.length];
};

// === MOTEUR IA ULTRA-RAPIDE ===
const getKey = (uk) =>
  uk && uk.trim().length > 10 ? uk.trim() : DEFAULT_API_KEY;

const geminiJSON = async (prompt, imageBase64, apiKey) => {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${getKey(
    apiKey
  )}`;
  const parts = [{ text: prompt }];
  if (imageBase64)
    parts.push({ inlineData: { mimeType: "image/jpeg", data: imageBase64 } });
  const ctrl = new AbortController();
  const tm = setTimeout(() => ctrl.abort(), 8000);
  try {
    let r = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts }],
        generationConfig: {
          responseMimeType: "application/json",
          temperature: 0.05,
        },
      }),
      signal: ctrl.signal,
    });
    if (r.status === 429) {
      await new Promise((x) => setTimeout(x, 1500));
      r = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts }],
          generationConfig: {
            responseMimeType: "application/json",
            temperature: 0.05,
          },
        }),
      });
    }
    clearTimeout(tm);
    if (!r.ok) return null;
    const d = await r.json();
    const raw = d.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!raw) return null;
    try {
      return JSON.parse(raw);
    } catch {
      const a = raw.indexOf("{"),
        b = raw.lastIndexOf("}");
      if (a !== -1 && b !== -1)
        try {
          return JSON.parse(raw.substring(a, b + 1));
        } catch {
          return null;
        }
      return null;
    }
  } catch {
    clearTimeout(tm);
    return null;
  }
};

const geminiText = async (prompt, apiKey) => {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${getKey(
    apiKey
  )}`;
  try {
    const ctrl = new AbortController();
    const tm = setTimeout(() => ctrl.abort(), 15000);
    let r = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.7 },
      }),
      signal: ctrl.signal,
    });
    clearTimeout(tm);
    if (r.status === 429) {
      await new Promise((x) => setTimeout(x, 2000));
      r = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { temperature: 0.7 },
        }),
      });
    }
    if (!r.ok)
      return r.status === 403
        ? "❌ Clé API invalide. Ajoutez votre clé dans ⚙️ Paramètres."
        : "⚠️ Erreur serveur.";
    const d = await r.json();
    return d.candidates?.[0]?.content?.parts?.[0]?.text || "Pas de réponse.";
  } catch (e) {
    return e.name === "AbortError" ? "⏳ Timeout." : "⚠️ Erreur connexion.";
  }
};

// === PROMPTS COURTS ===
const categPrompt = (input, rate, isImg) => `Expert comptable marocain. Date:${
  new Date().toISOString().split("T")[0]
}. 1EUR=${rate}MAD.
Catégorise: "${isImg ? "image reçu/facture" : input}"
Règles: prestataire/freelance/sous-traitant→pro/Prestataires/expense | client/vente/encaissement→pro/Revenus/income | logiciel/SaaS/hébergement→pro/Logiciels | pub/ads/marketing→pro/Marketing | bureau/coworking→pro/Bureau | resto/café/manger→perso/Alimentation | courses/supermarché→perso/Alimentation | loyer/eau/électricité/internet→perso/Logement | essence/taxi/uber→perso/Transport | vêtement/shopping→perso/Shopping | médecin/pharmacie/coiffeur→perso/Santé | épargne→perso/Épargne | dette/prêt→perso/Dettes | salaire reçu→perso/Salaire/income
Si prénom+prestataire→label:"Prestataire [Prénom]",pro. Montant en euros→convertir en MAD.
JSON: {"amount":number,"label":"court","type":"income|expense","category":"pro|perso","subCategory":"string","date":"YYYY-MM-DD"}`;

const setiPrompt = (trans, st, budget, tax) => {
  const cats = {};
  trans
    .filter((t) => t.type === "expense")
    .forEach((t) => {
      const k = t.subCategory || "Divers";
      cats[k] = (cats[k] || 0) + Number(t.amount);
    });
  const topCats = Object.entries(cats)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([k, v]) => `${k}:${Math.round(v)}MAD`)
    .join(", ");
  return `SETI coach financier (Ramit Sethi style). Tutoie. Français. Max 300 mots.
Revenus:${Math.round(st.viewedInc)}MAD Dépenses:${Math.round(
    st.viewedExp
  )}MAD Net:${Math.round(
    st.monthNet
  )}MAD Budget:${budget}MAD Perso:${Math.round(
    st.monthPersoExp
  )}MAD Reste:${Math.round(st.remainingBudget)}MAD CA pro:${Math.round(
    st.monthProInc
  )}MAD Charges:${Math.round(st.monthProExp)}MAD Top:${topCats}
3 sections: ### 🛡️ Stratégie ### 🧠 Comportement ### 🚀 3 Actions Concrètes`;
};

// === FALLBACK LOCAL ===
const parseLocal = (text, rate) => {
  const clean = text.replace(/(\d)\s+(\d)/g, "$1$2");
  const m = clean.match(/(\d+[.,]?\d*)/);
  const rawAmt = m ? parseFloat(m[0].replace(",", ".")) : "";
  const amount = /euro|balle|eur|€/i.test(text)
    ? (rawAmt * rate).toFixed(0)
    : rawAmt;
  let d = new Date();
  const low = text.toLowerCase();
  if (low.includes("avant-hier")) d.setDate(d.getDate() - 2);
  else if (low.includes("hier")) d.setDate(d.getDate() - 1);
  else {
    const dm = low.match(/(?:le|au)\s+(\d{1,2})/);
    if (dm) {
      const day = parseInt(dm[1]);
      if (day > 0 && day <= 31) {
        d.setDate(day);
        if (day > new Date().getDate() + 5) d.setMonth(d.getMonth() - 1);
      }
    }
  }
  const isIncome =
    /encaiss|reçu|gagné|rentr|vent|recette|paiement client|virement reçu/i.test(
      low
    );
  const isPro =
    /prestataire|freelance|sous-traitant|client|facture pro|pub|ads|marketing|logiciel|saas|hébergement|domaine/i.test(
      low
    );
  let label = text
    .replace(
      /je viens de payer|j'ai payé|jai payé|je viens d'acheter|j'ai acheté|achat de|achat|pour|le|la|les|un|une|des/gi,
      ""
    )
    .replace(/(\d+[.,]?\d*)/g, "")
    .replace(/euro|dirham|dhs|mad|€/gi, "")
    .replace(/aujourd'hui|hier|avant-hier/gi, "")
    .trim();
  if (label.length <= 2) label = isIncome ? "Encaissement" : "Dépense";
  else label = label.charAt(0).toUpperCase() + label.slice(1);
  return {
    amount,
    label,
    category: isPro || (isIncome && !low.includes("salaire")) ? "pro" : "perso",
    subCategory: "Divers",
    type: isIncome ? "income" : "expense",
    date: d.toISOString().split("T")[0],
  };
};

const TransactionRow = ({ t, onEdit, onDelete }) => {
  const isIncome = t.type === "income";
  const isPro = t.category === "pro";
  let k = (t.subCategory || t.category || "Divers").trim();
  k = k.charAt(0).toUpperCase() + k.slice(1).toLowerCase();
  const cc = stringToColor(k);
  return (
    <div
      className="flex items-center justify-between p-4 bg-white border-l-4 rounded-xl mb-3 shadow-sm hover:shadow-md transition-all"
      style={{
        borderLeftColor: cc,
        borderTop: "1px solid #f1f5f9",
        borderRight: "1px solid #f1f5f9",
        borderBottom: "1px solid #f1f5f9",
      }}
    >
      <div className="flex items-center gap-3 overflow-hidden">
        <div
          className={`p-2 rounded-full flex-shrink-0 ${
            isIncome
              ? "bg-emerald-100 text-emerald-600"
              : "bg-red-50 text-red-500"
          }`}
        >
          {isIncome ? (
            <ArrowUpCircle size={20} />
          ) : (
            <ArrowDownCircle size={20} />
          )}
        </div>
        <div className="min-w-0">
          <h4 className="font-semibold text-slate-800 truncate">
            {t.label || "Transaction"}
          </h4>
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <span
              className={`px-1.5 py-0.5 rounded ${
                isPro
                  ? "bg-blue-100 text-blue-700"
                  : "bg-slate-100 text-slate-600"
              }`}
            >
              {isPro ? "PRO" : "PERSO"}
            </span>
            {t.subCategory && t.subCategory !== "Divers" && (
              <span
                className="px-1.5 py-0.5 rounded flex items-center gap-1 truncate max-w-[100px]"
                style={{
                  backgroundColor: `${cc}20`,
                  color: cc,
                  border: `1px solid ${cc}40`,
                }}
              >
                <Tag size={10} /> {t.subCategory}
              </span>
            )}
            {!isIncome && t.feeling && (
              <span className="bg-slate-100 px-1.5 py-0.5 rounded flex items-center gap-1">
                {t.feeling === "love" ? (
                  <Heart size={12} className="text-pink-500 fill-pink-500" />
                ) : t.feeling === "waste" ? (
                  <Frown size={12} className="text-orange-500" />
                ) : (
                  <ShieldCheck size={12} className="text-slate-400" />
                )}
              </span>
            )}
            <span className="whitespace-nowrap">
              •{" "}
              {t.date.toLocaleDateString("fr-FR", {
                day: "numeric",
                month: "short",
              })}
            </span>
          </div>
          {t.note && (
            <p className="text-[10px] text-slate-400 mt-1 italic truncate flex items-center gap-1">
              <StickyNote size={10} /> "{t.note}"
            </p>
          )}
        </div>
      </div>
      <div className="flex flex-col items-end gap-1 ml-2">
        <span
          className={`font-bold text-sm whitespace-nowrap ${
            isIncome ? "text-emerald-600" : "text-slate-700"
          }`}
        >
          {isIncome ? "+" : "-"} {formatCurrency(t.amount)}
        </span>
        <div className="flex gap-2">
          <button
            onClick={() => onEdit(t)}
            className="text-slate-300 hover:text-blue-500 p-1"
          >
            <Pencil size={16} />
          </button>
          <button
            onClick={() => onDelete(t.id)}
            className="text-slate-300 hover:text-red-500 p-1"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const [user, setUser] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState(null);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [currentDate, setCurrentDate] = useState(new Date());
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState("");
  const recognitionRef = useRef(null);
  const [deleteId, setDeleteId] = useState(null);
  const [editId, setEditId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [successQuote, setSuccessQuote] = useState(null);
  const [successContext, setSuccessContext] = useState(null);
  const [aiInsight, setAiInsight] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showInsightModal, setShowInsightModal] = useState(false);
  const [monthlyBudget, setMonthlyBudget] = useState(20000);
  const [monthlyProBudget, setMonthlyProBudget] = useState(15000);
  const [exchangeRate, setExchangeRate] = useState(10.8);
  const [proTaxRate, setProTaxRate] = useState(20);
  const [userApiKey, setUserApiKey] = useState("");
  const [showBudgetEdit, setShowBudgetEdit] = useState(false);
  const [tempBudget, setTempBudget] = useState("");
  const [tempProBudget, setTempProBudget] = useState("");
  const [tempTaxRate, setTempTaxRate] = useState("");
  const [tempApiKey, setTempApiKey] = useState("");
  const [detailModal, setDetailModal] = useState(null);
  const [infoModal, setInfoModal] = useState(null);
  const [multiSelectModal, setMultiSelectModal] = useState(null);
  const [showExportModal, setShowExportModal] = useState(false);
  const [exportType, setExportType] = useState("month");
  const [exportYear, setExportYear] = useState(new Date().getFullYear());
  const [exportMonth, setExportMonth] = useState(new Date().getMonth());
  const [exportQuarter, setExportQuarter] = useState(
    Math.floor(new Date().getMonth() / 3)
  );
  const [pieViewType, setPieViewType] = useState("category");
  const [formState, setFormState] = useState({
    amount: "",
    label: "",
    category: "perso",
    subCategory: "",
    type: "expense",
    date: new Date().toISOString().split("T")[0],
    note: "",
    feeling: "need",
  });

  useEffect(() => {
    const initAuth = async () => {
      try {
        if (
          typeof __initial_auth_token !== "undefined" &&
          __initial_auth_token
        ) {
          try {
            await signInWithCustomToken(auth, __initial_auth_token);
          } catch {
            await signInAnonymously(auth);
          }
        } else {
          await signInAnonymously(auth);
        }
      } catch {
        try {
          await signInAnonymously(auth);
        } catch {
          setLoading(false);
          setAuthError("Erreur Auth");
        }
      }
    };
    initAuth();
    return onAuthStateChanged(
      auth,
      (u) => {
        setUser(u);
        setLoading(false);
        if (u) setAuthError(null);
      },
      (e) => {
        setAuthError(e.message);
        setLoading(false);
      }
    );
  }, []);

  useEffect(() => {
    if (!user) return;
    const unsub1 = onSnapshot(
      collection(db, "artifacts", appId, "users", user.uid, "transactions"),
      (snap) => {
        const data = snap.docs.map((d) => ({
          id: d.id,
          ...d.data(),
          date: d.data().transactionDate?.toDate() || new Date(),
        }));
        data.sort((a, b) => b.date - a.date);
        setTransactions(data);
      },
      (err) => {
        if (err.code === "permission-denied")
          setAuthError("🔒 Règles Firestore expirées.");
      }
    );
    const unsub2 = onSnapshot(
      doc(db, "artifacts", appId, "users", user.uid, "settings", "general"),
      (snap) => {
        if (snap.exists()) {
          const d = snap.data();
          if (d.budget) setMonthlyBudget(d.budget);
          if (d.proBudget) setMonthlyProBudget(d.proBudget);
          if (d.exchangeRate) setExchangeRate(d.exchangeRate);
          if (d.proTaxRate) setProTaxRate(d.proTaxRate);
          if (d.geminiApiKey) setUserApiKey(d.geminiApiKey);
        }
      }
    );
    return () => {
      unsub1();
      unsub2();
    };
  }, [user]);

  const currentMonthTransactions = useMemo(
    () =>
      transactions.filter(
        (t) =>
          t.date.getMonth() === currentDate.getMonth() &&
          t.date.getFullYear() === currentDate.getFullYear()
      ),
    [transactions, currentDate]
  );

  const stats = useMemo(() => {
    const now = new Date();
    const cY = now.getFullYear(),
      cM = now.getMonth(),
      cQ = Math.floor(cM / 3);
    let monthNet = 0,
      quarterNet = 0,
      yearNet = 0,
      monthPersoExp = 0,
      monthProExp = 0,
      monthProInc = 0,
      monthPersoInc = 0,
      monthSavings = 0;
    transactions.forEach((t) => {
      const v = Number(t.amount),
        sv = t.type === "income" ? v : -v,
        td = t.date;
      if (td.getFullYear() === cY) {
        yearNet += sv;
        if (Math.floor(td.getMonth() / 3) === cQ) quarterNet += sv;
        if (td.getMonth() === cM) {
          monthNet += sv;
          if (t.type === "expense") {
            const sc = (t.subCategory || "").toLowerCase();
            if (
              sc.includes("epargne") ||
              sc.includes("épargne") ||
              sc.includes("invest")
            )
              monthSavings += v;
            if (t.category === "perso") monthPersoExp += v;
            if (t.category === "pro") monthProExp += v;
          } else {
            if (t.category === "perso") monthPersoInc += v;
            if (t.category === "pro") monthProInc += v;
          }
        }
      }
    });
    const viewedInc = currentMonthTransactions
      .filter((t) => t.type === "income")
      .reduce((a, t) => a + Number(t.amount), 0);
    const viewedExp = currentMonthTransactions
      .filter((t) => t.type === "expense")
      .reduce((a, t) => a + Number(t.amount), 0);
    const dom = Math.max(now.getDate(), 1);
    const daysInMonth = new Date(
      currentDate.getFullYear(),
      currentDate.getMonth() + 1,
      0
    ).getDate();
    const timeProgress = (dom / daysInMonth) * 100;
    const budgetProgress = (monthPersoExp / monthlyBudget) * 100;
    const monthlyGlobalSavings =
      monthProInc + monthPersoInc - (monthProExp + monthPersoExp);
    return {
      monthNet,
      quarterNet,
      yearNet,
      monthPersoExp,
      monthPersoInc,
      remainingBudget: monthlyBudget - monthPersoExp,
      dailyPersoAvg: monthPersoExp / dom,
      monthSavings,
      monthProExp,
      monthProInc,
      proBalance: monthProInc - monthProExp,
      proMargin:
        monthProInc > 0 ? ((monthProInc - monthProExp) / monthProInc) * 100 : 0,
      estimatedTaxes: monthProInc * (proTaxRate / 100),
      superNet: monthProInc - monthProExp - monthProInc * (proTaxRate / 100),
      proBurnRate: monthProExp / dom,
      viewedInc,
      viewedExp,
      budgetProgress,
      proBudgetProgress: (monthProExp / monthlyProBudget) * 100,
      isBudgetDanger: budgetProgress > timeProgress + 10,
      timeProgress,
      projection24: monthlyGlobalSavings * 24,
      monthlyGlobalSavings,
    };
  }, [
    transactions,
    currentMonthTransactions,
    monthlyBudget,
    monthlyProBudget,
    proTaxRate,
    currentDate,
  ]);

  const pieData = useMemo(() => {
    const map = {};
    const tt =
      activeTab === "dashboard"
        ? currentMonthTransactions
        : currentMonthTransactions.filter((t) => t.category === activeTab);
    tt.filter((t) => t.type === "expense").forEach((t) => {
      let k;
      if (pieViewType === "category" || activeTab !== "dashboard") {
        k = (t.subCategory || t.category || "Divers").trim();
        k = k.charAt(0).toUpperCase() + k.slice(1).toLowerCase();
      } else {
        k = t.category === "pro" ? "Professionnel" : "Personnel";
      }
      map[k] = (map[k] || 0) + Number(t.amount);
    });
    let data = Object.keys(map)
      .map((k) => ({ name: k, value: map[k] }))
      .sort((a, b) => b.value - a.value);
    if (
      (pieViewType === "category" || activeTab !== "dashboard") &&
      data.length > 6
    ) {
      const top5 = data.slice(0, 5);
      return [
        ...top5,
        {
          name: "Autres",
          value: data.slice(5).reduce((a, c) => a + c.value, 0),
        },
      ];
    }
    return data;
  }, [currentMonthTransactions, activeTab, pieViewType]);

  const barData = useMemo(() => {
    const tt =
      activeTab === "dashboard"
        ? currentMonthTransactions
        : currentMonthTransactions.filter((t) => t.category === activeTab);
    const dim = new Date(
      currentDate.getFullYear(),
      currentDate.getMonth() + 1,
      0
    ).getDate();
    const dd = [];
    for (let i = 1; i <= dim; i++) {
      const dt = tt.filter((t) => t.date.getDate() === i);
      const inc = dt
        .filter((t) => t.type === "income")
        .reduce((s, t) => s + t.amount, 0);
      const exp = dt
        .filter((t) => t.type === "expense")
        .reduce((s, t) => s + t.amount, 0);
      if (inc > 0 || exp > 0) dd.push({ day: i, income: inc, expense: exp });
    }
    return dd;
  }, [currentMonthTransactions, activeTab, currentDate]);

  const changeMonth = (dir) => {
    const nd = new Date(currentDate);
    nd.setMonth(nd.getMonth() + dir);
    setCurrentDate(nd);
    setAiInsight(null);
  };

  const handleSaveBudget = async () => {
    if (!user) return;
    await setDoc(
      doc(db, "artifacts", appId, "users", user.uid, "settings", "general"),
      {
        budget: parseFloat(tempBudget) || monthlyBudget,
        proBudget: parseFloat(tempProBudget) || monthlyProBudget,
        proTaxRate: parseFloat(tempTaxRate) || proTaxRate,
        geminiApiKey: tempApiKey || userApiKey,
      },
      { merge: true }
    );
    setShowBudgetEdit(false);
  };

  const handleExport = () => {
    let fd = [],
      fn = `SmartWallet_${exportYear}`;
    if (exportType === "month") {
      fd = transactions.filter(
        (t) =>
          t.date.getFullYear() === exportYear &&
          t.date.getMonth() === exportMonth
      );
      fn += `_${exportMonth + 1}`;
    } else {
      fd = transactions.filter(
        (t) =>
          t.date.getFullYear() === exportYear &&
          Math.floor(t.date.getMonth() / 3) === exportQuarter
      );
      fn += `_Q${exportQuarter + 1}`;
    }
    if (!fd.length) return;
    const rows = [
      "Date,Type,Catégorie,Sous-Catégorie,Libellé,Montant,Note,Sentiment",
      ...fd.map((t) =>
        [
          t.date.toISOString().split("T")[0],
          t.type,
          t.category,
          t.subCategory || "",
          `"${t.label.replace(/"/g, '""')}"`,
          t.amount,
          `"${(t.note || "").replace(/"/g, '""')}"`,
          t.feeling || "",
        ].join(",")
      ),
    ];
    const a = document.createElement("a");
    a.href =
      "data:text/csv;charset=utf-8," + encodeURIComponent(rows.join("\n"));
    a.download = fn + ".csv";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setShowExportModal(false);
  };

  // === PROCESSEUR IA — FORM VISIBLE IMMÉDIATEMENT, IA RAFFINE EN BACKGROUND ===
  const processAIInput = async (input, type) => {
    if (type === "voice" && (!input || !input.trim())) return;
    setShowForm(true);
    setEditId(null);
    // Local instantané
    const local = type === "voice" ? parseLocal(input, exchangeRate) : null;
    if (local)
      setFormState({
        amount: local.amount,
        label: local.label,
        category: local.category,
        subCategory: local.subCategory,
        type: local.type,
        date: local.date,
        note: input,
        feeling: "need",
      });
    // IA en background
    setIsProcessing(true);
    const isImg = type === "image";
    const ai = await geminiJSON(
      categPrompt(isImg ? "" : input, exchangeRate, isImg),
      isImg ? input : null,
      userApiKey
    );
    if (ai && ai.amount)
      setFormState((prev) => ({
        ...prev,
        amount: ai.amount,
        label: ai.label || prev.label,
        category: ai.category || prev.category,
        subCategory: ai.subCategory || prev.subCategory,
        type: ai.type || prev.type,
        date: ai.date || prev.date,
        note: type === "voice" ? input : prev.note,
      }));
    setIsProcessing(false);
  };

  const handleMicClick = () => {
    if (isRecording) {
      if (recognitionRef.current) recognitionRef.current.stop();
      setIsRecording(false);
      if (transcript) processAIInput(transcript, "voice");
    } else {
      const R = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!R) return alert("Micro non supporté");
      const r = new R();
      r.lang = "fr-FR";
      r.continuous = true;
      r.interimResults = true;
      r.onstart = () => {
        setIsRecording(true);
        setTranscript("");
      };
      r.onresult = (e) =>
        setTranscript(
          Array.from(e.results)
            .map((r) => r[0].transcript)
            .join("")
        );
      r.onerror = () => setIsRecording(false);
      r.onend = () => setIsRecording(false);
      recognitionRef.current = r;
      r.start();
    }
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onloadend = async () => {
      await processAIInput(reader.result.split(",")[1], "image");
    };
  };

  const triggerSuccess = (amount = 0, type = "expense") => {
    setSuccessQuote(
      WEALTH_QUOTES[Math.floor(Math.random() * WEALTH_QUOTES.length)]
    );
    setSuccessContext({ amount, type });
    setShowSuccess(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user || !formState.amount) return;
    setIsSubmitting(true);
    try {
      const dp = formState.date.split("-");
      const td = new Date(dp[0], dp[1] - 1, dp[2], 12, 0, 0);
      const payload = {
        ...formState,
        amount: parseFloat(formState.amount),
        currency: "MAD",
        transactionDate: Timestamp.fromDate(td),
        updatedAt: serverTimestamp(),
      };
      if (editId) {
        await updateDoc(
          doc(
            db,
            "artifacts",
            appId,
            "users",
            user.uid,
            "transactions",
            editId
          ),
          payload
        );
      } else {
        await addDoc(
          collection(db, "artifacts", appId, "users", user.uid, "transactions"),
          { ...payload, createdAt: serverTimestamp() }
        );
        triggerSuccess(parseFloat(formState.amount), formState.type);
      }
      setShowForm(false);
      setFormState({
        ...formState,
        amount: "",
        label: "",
        subCategory: "",
        note: "",
        feeling: "need",
      });
    } catch {
      alert("Erreur");
    }
    setIsSubmitting(false);
  };

  const startEdit = (t) => {
    setEditId(t.id);
    setFormState({
      amount: t.amount,
      label: t.label,
      category: t.category,
      subCategory: t.subCategory || "",
      type: t.type,
      date: t.date.toISOString().split("T")[0],
      note: t.note || "",
      feeling: t.feeling || "need",
    });
    setShowForm(true);
  };
  const confirmDelete = async () => {
    if (deleteId) {
      await deleteDoc(
        doc(db, "artifacts", appId, "users", user.uid, "transactions", deleteId)
      );
      setDeleteId(null);
    }
  };

  const generateAiInsight = async () => {
    if (!currentMonthTransactions.length) {
      setAiInsight("📭 Aucune transaction ce mois.");
      setShowInsightModal(true);
      return;
    }
    setIsAnalyzing(true);
    setShowInsightModal(true);
    setAiInsight(null);
    const r = await geminiText(
      setiPrompt(currentMonthTransactions, stats, monthlyBudget, proTaxRate),
      userApiKey
    );
    setAiInsight(r);
    setIsAnalyzing(false);
  };

  const handleOpenMultiSelect = (type) => {
    let tt =
      type === "all"
        ? currentMonthTransactions.filter((t) => t.type === "expense")
        : currentMonthTransactions.filter(
            (t) => t.type === "expense" && t.category === type
          );
    const map = {};
    tt.forEach((t) => {
      let k = (t.subCategory || t.category || "Divers").trim();
      k = k.charAt(0).toUpperCase() + k.slice(1).toLowerCase();
      map[k] = (map[k] || 0) + Number(t.amount);
    });
    const cats = Object.keys(map)
      .map((k) => ({
        name: k,
        value: map[k],
        color: stringToColor(k),
        selected: false,
      }))
      .sort((a, b) => b.value - a.value);
    setMultiSelectModal({
      title:
        type === "perso"
          ? "Calculateur Perso"
          : type === "pro"
          ? "Calculateur Pro"
          : "Calculateur Global",
      totalMonth: tt.reduce((s, t) => s + Number(t.amount), 0),
      categories: cats,
    });
  };

  if (loading)
    return (
      <div className="flex h-screen items-center justify-center text-slate-500">
        <Loader2 className="animate-spin mr-2" /> Chargement...
      </div>
    );
  if (authError)
    return (
      <div className="flex flex-col h-screen items-center justify-center p-6 text-center bg-slate-50">
        <div className="bg-red-100 p-4 rounded-full mb-4 animate-pulse">
          <ShieldAlert size={48} className="text-red-500" />
        </div>
        <h3 className="font-black text-2xl text-slate-800 mb-2">
          Accès Refusé
        </h3>
        <p className="text-sm text-slate-600 mb-6 border-l-4 border-red-500 pl-4 py-2 bg-white rounded shadow-sm">
          {authError}
        </p>
        <button
          onClick={() => window.location.reload()}
          className="bg-slate-900 text-white px-6 py-3 rounded-xl font-bold shadow-lg"
        >
          Réessayer
        </button>
      </div>
    );

  const isExpense = formState.type === "expense";
  const bgColor = isExpense ? "bg-red-50" : "bg-emerald-50";
  const borderColor = isExpense ? "border-red-200" : "border-emerald-200";
  const textColor = isExpense ? "text-red-600" : "text-emerald-600";
  const btnColor = isExpense ? "bg-red-600" : "bg-emerald-600";
  const monthName = currentDate.toLocaleString("fr-FR", { month: "long" });
  const dateRangeLabel = `1er ${monthName} - Aujourd'hui`;

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 pb-24 relative">
      {showSuccess && successQuote && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-gradient-to-br from-yellow-400 to-orange-500 w-full max-w-sm rounded-3xl p-8 text-center shadow-2xl border-4 border-white/30 relative">
            <button
              onClick={() => setShowSuccess(false)}
              className="absolute top-4 right-4 bg-white/20 p-2 rounded-full hover:bg-white/30 text-white"
            >
              <X size={20} />
            </button>
            {successContext?.type === "income" && (
              <div className="bg-red-600 rounded-2xl p-4 mb-6 text-white border-2 border-white/20 shadow-lg">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <Zap
                    size={24}
                    className="text-yellow-300 fill-yellow-300 animate-pulse"
                  />
                  <h3 className="font-black text-lg uppercase tracking-wider">
                    ACTION REQUISE
                  </h3>
                </div>
                <p className="font-medium text-sm text-red-100 mb-2">
                  Encaissement de{" "}
                  <span className="font-bold text-white">
                    {formatCurrency(successContext.amount)}
                  </span>
                </p>
                <div className="bg-white/10 p-3 rounded-xl">
                  <p className="text-xs uppercase font-bold text-red-200 mb-1">
                    Automatisation (20%)
                  </p>
                  <p className="text-2xl font-black text-white">
                    {formatCurrency(successContext.amount * 0.2)}
                  </p>
                  <p className="text-xs italic text-white/80 mt-1">
                    "Vire vers ton épargne MAINTENANT."
                  </p>
                </div>
              </div>
            )}
            <div className="bg-white/20 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
              <Trophy size={40} className="text-white" />
            </div>
            <h2 className="text-3xl font-black text-white mb-2">EXCELLENT !</h2>
            <p className="text-white/90 font-medium mb-6 uppercase tracking-wider text-xs">
              Habitude Validée
            </p>
            <div className="bg-white/10 rounded-xl p-4 border border-white/20 relative">
              <Quote
                size={24}
                className="text-white/40 absolute -top-3 -left-2"
              />
              <p className="text-white font-medium italic text-lg leading-relaxed mb-3">
                "{successQuote.text}"
              </p>
              <p className="text-white/80 text-xs font-bold uppercase tracking-widest">
                — {successQuote.author}
              </p>
            </div>
          </div>
        </div>
      )}

      <div className="bg-white px-6 py-4 shadow-sm border-b border-slate-100 sticky top-0 z-20 flex justify-between items-center">
        <h1 className="text-xl font-extrabold text-slate-800 flex items-center gap-2">
          <Wallet className="text-blue-600" /> SmartWallet{" "}
          <span className="text-xs bg-slate-100 px-2 py-1 rounded text-slate-500">
            V54
          </span>
        </h1>
        <div className="flex gap-2">
          <label className="bg-blue-100 text-blue-600 p-2 rounded-full hover:bg-blue-200 cursor-pointer shadow-sm">
            <Camera size={20} />
            <input
              type="file"
              accept="image/*,application/pdf"
              className="hidden"
              onChange={handleImageUpload}
            />
          </label>
          <button
            onClick={() => setShowExportModal(true)}
            className="bg-slate-100 text-slate-600 p-2 rounded-full hover:bg-slate-200"
          >
            <FileSpreadsheet size={20} />
          </button>
          <button
            onClick={() => {
              setEditId(null);
              setFormState({
                ...formState,
                amount: "",
                label: "",
                note: "",
                feeling: "need",
              });
              setShowForm(true);
            }}
            className="bg-slate-900 text-white p-2 rounded-full shadow-lg hover:bg-slate-800"
          >
            <Plus size={20} />
          </button>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-6 space-y-6">
        {activeTab === "dashboard" && (
          <>
            <div className="bg-gradient-to-r from-indigo-600 to-blue-600 text-white rounded-3xl p-6 shadow-xl relative overflow-hidden">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-2">
                  <div className="bg-white/20 p-2 rounded-lg">
                    <Rocket size={20} className="text-yellow-300" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg flex items-center gap-2">
                      Projection 24 Mois{" "}
                      <button
                        onClick={() =>
                          setInfoModal({
                            type: "projection",
                            title: "🚀 Projection 24 Mois",
                            content: (
                              <div className="space-y-3">
                                <p className="text-sm text-slate-600">
                                  Calcul:{" "}
                                  <strong>(Revenus - Dépenses) × 24</strong>
                                </p>
                                <div className="border-t pt-2 mt-2">
                                  <p className="text-xs font-bold text-blue-600 uppercase mb-1 flex items-center gap-1">
                                    <Lightbulb size={12} /> Ramit Sethi :
                                  </p>
                                  <p className="text-xs text-slate-500 italic">
                                    "Automatisez un virement le 1er du mois."
                                  </p>
                                </div>
                              </div>
                            ),
                          })
                        }
                        className="text-white/50 hover:text-white"
                      >
                        <Info size={16} />
                      </button>
                    </h3>
                    <p className="text-blue-200 text-xs">Basé sur ce mois</p>
                  </div>
                </div>
              </div>
              <span className="text-4xl font-black">
                {formatCurrency(stats.projection24)}
              </span>
              <p className="text-xs text-blue-100 mt-2 opacity-80">
                Épargne de {formatCurrency(stats.monthlyGlobalSavings)}/mois.
              </p>
            </div>

            <div className="bg-slate-900 text-white rounded-3xl p-6 shadow-xl">
              <div className="flex justify-between items-start mb-4">
                <p className="text-slate-400 text-sm font-medium flex items-center gap-2">
                  <Target size={16} /> Soldes Nets
                </p>
                <button
                  onClick={() => {
                    setTempBudget(monthlyBudget);
                    setTempProBudget(monthlyProBudget);
                    setTempTaxRate(proTaxRate);
                    setTempApiKey(userApiKey);
                    setShowBudgetEdit(true);
                  }}
                  className="bg-white/10 p-1.5 rounded-lg hover:bg-white/20"
                >
                  <Settings size={16} className="text-slate-300" />
                </button>
              </div>
              <div className="grid grid-cols-3 gap-2 text-center mb-6">
                {[
                  { l: "Mois", v: stats.monthNet },
                  { l: "Trim.", v: stats.quarterNet },
                  { l: "Année", v: stats.yearNet },
                ].map((x, i) => (
                  <div
                    key={i}
                    className="bg-white/10 rounded-xl p-3 border border-white/5"
                  >
                    <p className="text-[10px] text-slate-400 uppercase font-bold mb-1">
                      {x.l}
                    </p>
                    <p
                      className={`font-bold text-sm ${
                        x.v >= 0 ? "text-emerald-400" : "text-red-400"
                      }`}
                    >
                      {formatCurrency(x.v)}
                    </p>
                  </div>
                ))}
              </div>
              <div className="bg-white/5 rounded-2xl p-3 border border-white/10">
                <div className="flex items-center justify-between mb-3 text-slate-300">
                  <button onClick={() => changeMonth(-1)}>
                    <ChevronLeft />
                  </button>
                  <span className="font-bold text-white capitalize">
                    {currentDate.toLocaleString("fr-FR", {
                      month: "long",
                      year: "numeric",
                    })}
                  </span>
                  <button onClick={() => changeMonth(1)}>
                    <ChevronRight />
                  </button>
                </div>
                <div className="flex gap-2 text-center">
                  <div className="flex-1 bg-emerald-500/20 rounded-lg p-2">
                    <span className="text-xs text-emerald-300 block">
                      Entrées
                    </span>
                    <span className="font-bold text-emerald-400">
                      {formatCurrency(stats.viewedInc)}
                    </span>
                  </div>
                  <div className="flex-1 bg-red-500/20 rounded-lg p-2">
                    <span className="text-xs text-red-300 block">Sorties</span>
                    <span className="font-bold text-red-400">
                      {formatCurrency(stats.viewedExp)}
                    </span>
                  </div>
                </div>
              </div>
              <button
                onClick={generateAiInsight}
                className="mt-4 w-full flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-indigo-600 px-4 py-2 rounded-xl text-sm font-bold shadow-lg border border-white/20"
              >
                <Sparkles size={16} className="text-yellow-300" /> Analyse SETI
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div
                className={`p-5 rounded-3xl shadow-sm border ${
                  stats.isBudgetDanger
                    ? "bg-red-50 border-red-200"
                    : "bg-white border-slate-100"
                }`}
              >
                <div className="flex justify-between items-center mb-2">
                  <h3
                    className={`font-bold text-sm ${
                      stats.isBudgetDanger ? "text-red-800" : "text-slate-800"
                    }`}
                  >
                    Budget Perso ({monthName})
                  </h3>
                  <span
                    className={`text-xs font-bold ${
                      stats.isBudgetDanger ? "text-red-600" : "text-slate-500"
                    }`}
                  >
                    {Math.round(stats.budgetProgress)}%
                  </span>
                </div>
                <div className="h-3 bg-white rounded-full overflow-hidden mb-2 border border-slate-100">
                  <div
                    className={`h-full transition-all duration-1000 ${
                      stats.budgetProgress > 100
                        ? "bg-red-600"
                        : stats.isBudgetDanger
                        ? "bg-orange-500"
                        : "bg-emerald-500"
                    }`}
                    style={{ width: `${Math.min(stats.budgetProgress, 100)}%` }}
                  ></div>
                </div>
                <div className="flex justify-between text-xs font-medium mb-1">
                  <span>{formatCurrency(stats.monthPersoExp)}</span>
                  <span>{formatCurrency(monthlyBudget)}</span>
                </div>
                {stats.isBudgetDanger && (
                  <p className="text-xs text-red-600 font-bold mt-2 flex items-center gap-1">
                    <AlertOctagon size={12} /> Reste{" "}
                    {formatCurrency(stats.remainingBudget)}
                  </p>
                )}
              </div>
              <div className="bg-white p-5 rounded-3xl shadow-sm border border-slate-100">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-bold text-slate-800 text-sm">
                    Budget Pro
                  </h3>
                  <span className="text-xs font-bold text-slate-500">
                    {Math.round(stats.proBudgetProgress)}%
                  </span>
                </div>
                <div className="h-3 bg-slate-100 rounded-full overflow-hidden mb-2">
                  <div
                    className="h-full bg-blue-500 transition-all duration-1000"
                    style={{
                      width: `${Math.min(stats.proBudgetProgress, 100)}%`,
                    }}
                  ></div>
                </div>
                <div className="flex justify-between text-xs font-medium">
                  <span className="text-blue-700">
                    {formatCurrency(stats.monthProExp)}
                  </span>
                  <span className="text-slate-400">
                    sur {formatCurrency(monthlyProBudget)}
                  </span>
                </div>
              </div>
            </div>
          </>
        )}

        <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 text-center">
          <p className="text-slate-400 text-xs uppercase font-bold tracking-wider mb-2">
            Assistant Vocal
          </p>
          <button
            onClick={handleMicClick}
            className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto transition-all ${
              isRecording
                ? "bg-red-500 animate-pulse scale-110"
                : "bg-blue-600 shadow-blue-200 shadow-xl"
            }`}
          >
            {isRecording ? (
              <StopCircle className="text-white" />
            ) : (
              <Mic className="text-white" />
            )}
          </button>
          <p
            className={`mt-4 text-sm italic h-6 ${
              isRecording ? "text-blue-600 font-bold" : "text-slate-500"
            }`}
          >
            {isRecording
              ? transcript || "Je vous écoute..."
              : "Dites : '11500 Dhs prestataire Charbel'"}
          </p>
        </div>

        <div className="flex bg-white p-1 rounded-xl shadow-sm border border-slate-100 sticky top-20 z-10">
          {["dashboard", "perso", "pro"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${
                activeTab === tab
                  ? "bg-slate-100 text-slate-900 shadow-sm"
                  : "text-slate-400"
              }`}
            >
              {tab === "dashboard"
                ? "Vue d'ensemble"
                : tab === "perso"
                ? "Gestion Perso"
                : "Gestion Pro"}
            </button>
          ))}
        </div>

        <div className="space-y-4">
          {activeTab === "perso" && (
            <div className="space-y-4">
              <p className="text-xs text-center text-slate-400 font-bold uppercase tracking-widest mb-2">
                📅 {dateRangeLabel}
              </p>
              <div className="bg-gradient-to-br from-purple-50 to-white p-6 rounded-3xl shadow-sm border border-purple-100">
                <h3 className="text-lg font-bold text-purple-900 mb-4 flex items-center gap-2">
                  <PiggyBank size={20} className="text-purple-600" /> Santé
                  Financière
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white p-4 rounded-2xl shadow-sm border border-purple-50">
                    <p className="text-xs text-slate-400 uppercase font-bold mb-1">
                      Reste à Vivre
                    </p>
                    <p
                      className={`text-xl font-black ${
                        stats.remainingBudget >= 0
                          ? "text-emerald-600"
                          : "text-red-500"
                      }`}
                    >
                      {formatCurrency(stats.remainingBudget)}
                    </p>
                  </div>
                  <div className="bg-white p-4 rounded-2xl shadow-sm border border-purple-50">
                    <p className="text-xs text-slate-400 uppercase font-bold mb-1">
                      Épargne
                    </p>
                    <p className="text-xl font-black text-purple-600">
                      {formatCurrency(stats.monthSavings)}
                    </p>
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-between bg-white p-3 rounded-xl border border-purple-50">
                  <span className="text-sm text-slate-500 font-medium">
                    Moyenne/Jour
                  </span>
                  <span className="font-bold text-slate-800">
                    {formatCurrency(stats.dailyPersoAvg)}
                  </span>
                </div>
                <div className="mt-4 flex gap-2">
                  <div className="flex-1 bg-red-50 p-2 rounded-lg text-center">
                    <Frown size={16} className="mx-auto text-red-400 mb-1" />
                    <span className="text-xs font-bold text-red-600">
                      {formatCurrency(
                        currentMonthTransactions
                          .filter(
                            (t) => t.type === "expense" && t.feeling === "waste"
                          )
                          .reduce((s, t) => s + Number(t.amount), 0)
                      )}
                    </span>
                    <p className="text-[10px] text-red-400">Regrets</p>
                  </div>
                  <div className="flex-1 bg-pink-50 p-2 rounded-lg text-center">
                    <Heart size={16} className="mx-auto text-pink-400 mb-1" />
                    <span className="text-xs font-bold text-pink-600">
                      {formatCurrency(
                        currentMonthTransactions
                          .filter(
                            (t) => t.type === "expense" && t.feeling === "love"
                          )
                          .reduce((s, t) => s + Number(t.amount), 0)
                      )}
                    </span>
                    <p className="text-[10px] text-pink-400">Kiffs</p>
                  </div>
                </div>
              </div>
              <div
                className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 min-h-[300px] flex flex-col cursor-pointer hover:border-purple-200"
                onClick={() => handleOpenMultiSelect("perso")}
              >
                <h3 className="text-xs font-bold text-slate-400 uppercase mb-2 flex items-center gap-2">
                  <Calculator size={14} /> Répartition Perso
                </h3>
                <div className="flex-1 w-full h-48">
                  <ResponsiveContainer width="100%" height="100%">
                    <RePie>
                      <Pie
                        data={pieData}
                        cx="50%"
                        cy="50%"
                        innerRadius={40}
                        outerRadius={70}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {pieData.map((e, i) => (
                          <Cell key={i} fill={stringToColor(e.name)} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(v) => formatCurrency(v)} />
                      <Legend
                        iconType="circle"
                        layout="horizontal"
                        verticalAlign="bottom"
                        wrapperStyle={{ fontSize: "10px" }}
                      />
                    </RePie>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}

          {activeTab === "pro" && (
            <div className="space-y-4">
              <p className="text-xs text-center text-slate-400 font-bold uppercase tracking-widest mb-2">
                📅 {dateRangeLabel}
              </p>
              <div className="bg-gradient-to-br from-blue-50 to-white p-6 rounded-3xl shadow-sm border border-blue-100">
                <h3 className="text-lg font-bold text-blue-900 mb-4 flex items-center gap-2">
                  <Briefcase size={20} className="text-blue-600" /> Performance
                  Business
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white p-4 rounded-2xl shadow-sm border border-blue-50">
                    <p className="text-xs text-slate-400 uppercase font-bold mb-1">
                      CA
                    </p>
                    <p className="text-xl font-black text-blue-600">
                      {formatCurrency(stats.monthProInc)}
                    </p>
                  </div>
                  <div className="bg-white p-4 rounded-2xl shadow-sm border border-blue-50">
                    <p className="text-xs text-slate-400 uppercase font-bold mb-1">
                      Bénéfice Net
                    </p>
                    <p
                      className={`text-xl font-black ${
                        stats.proBalance >= 0
                          ? "text-emerald-600"
                          : "text-red-500"
                      }`}
                    >
                      {formatCurrency(stats.proBalance)}
                    </p>
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-between bg-white p-3 rounded-xl border border-blue-50">
                  <span className="text-sm text-slate-500 flex items-center gap-1">
                    <Percent size={14} /> Marge
                  </span>
                  <span
                    className={`font-bold ${
                      stats.proMargin > 20
                        ? "text-emerald-500"
                        : "text-orange-500"
                    }`}
                  >
                    {stats.proMargin.toFixed(1)}%
                  </span>
                </div>
                <div
                  onClick={() =>
                    setInfoModal({
                      type: "superNet",
                      title: "💰 Salaire Disponible",
                      content: (
                        <div className="space-y-3">
                          <div className="bg-slate-50 p-3 rounded-lg text-sm space-y-1">
                            <div className="flex justify-between">
                              <span>Bénéfice:</span>
                              <span className="font-bold">
                                {formatCurrency(stats.proBalance)}
                              </span>
                            </div>
                            <div className="flex justify-between text-red-500">
                              <span>- Taxes ({proTaxRate}%):</span>
                              <span>
                                {formatCurrency(stats.estimatedTaxes)}
                              </span>
                            </div>
                            <div className="border-t pt-1 flex justify-between font-black text-emerald-600">
                              <span>= Super Net:</span>
                              <span>{formatCurrency(stats.superNet)}</span>
                            </div>
                          </div>
                        </div>
                      ),
                    })
                  }
                  className="bg-slate-900 text-white p-4 rounded-2xl shadow-lg mt-4 cursor-pointer hover:scale-[1.02] transition-transform relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 p-4 opacity-10">
                    <Coins size={64} />
                  </div>
                  <p className="text-xs text-slate-400 uppercase font-bold mb-2 flex items-center gap-1">
                    <Wallet2 size={12} /> Super Net <HelpCircle size={10} />
                  </p>
                  <div className="flex items-end justify-between">
                    <span className="text-2xl font-black text-emerald-400">
                      {formatCurrency(stats.superNet)}
                    </span>
                    <p className="text-[10px] text-slate-400">
                      Après {proTaxRate}% taxes
                    </p>
                  </div>
                </div>
                <div
                  onClick={() =>
                    setInfoModal({
                      type: "burnRate",
                      title: "🔥 Burn Rate",
                      content: (
                        <div className="space-y-3">
                          <div className="bg-slate-50 p-3 rounded-lg text-sm space-y-1">
                            <div className="flex justify-between">
                              <span>Charges Pro:</span>
                              <span className="font-bold">
                                {formatCurrency(stats.monthProExp)}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span>/ {new Date().getDate()} jours</span>
                            </div>
                            <div className="border-t pt-1 flex justify-between font-black text-orange-600">
                              <span>= Coût/Jour:</span>
                              <span>{formatCurrency(stats.proBurnRate)}</span>
                            </div>
                          </div>
                        </div>
                      ),
                    })
                  }
                  className="mt-4 bg-orange-50 p-4 rounded-2xl border border-orange-100 cursor-pointer hover:bg-orange-100"
                >
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-xs text-orange-400 uppercase font-bold flex items-center gap-1">
                        <Flame size={12} /> Burn Rate
                      </p>
                      <p className="text-xl font-black text-orange-600">
                        {formatCurrency(stats.proBurnRate)}{" "}
                        <span className="text-xs font-medium text-orange-400">
                          /jour
                        </span>
                      </p>
                    </div>
                    <HelpCircle size={16} className="text-orange-300" />
                  </div>
                </div>
              </div>
              <div
                className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 min-h-[300px] flex flex-col cursor-pointer hover:border-blue-200"
                onClick={() => handleOpenMultiSelect("pro")}
              >
                <h3 className="text-xs font-bold text-slate-400 uppercase mb-2 flex items-center gap-2">
                  <Calculator size={14} /> Charges Pro
                </h3>
                <div className="flex-1 w-full h-48">
                  <ResponsiveContainer width="100%" height="100%">
                    <RePie>
                      <Pie
                        data={pieData}
                        cx="50%"
                        cy="50%"
                        innerRadius={40}
                        outerRadius={70}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {pieData.map((e, i) => (
                          <Cell key={i} fill={stringToColor(e.name)} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(v) => formatCurrency(v)} />
                      <Legend
                        iconType="circle"
                        layout="horizontal"
                        verticalAlign="bottom"
                        wrapperStyle={{ fontSize: "10px" }}
                      />
                    </RePie>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}

          {activeTab === "dashboard" && pieData.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div
                className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 min-h-[300px] flex flex-col cursor-pointer hover:border-blue-300"
                onClick={() => handleOpenMultiSelect("all")}
              >
                <div className="flex justify-between items-center mb-2">
                  <h3 className="text-xs font-bold text-slate-400 uppercase flex items-center gap-2">
                    <Calculator size={14} /> Répartition
                  </h3>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setPieViewType((p) =>
                        p === "category" ? "pro_perso" : "category"
                      );
                    }}
                    className="text-[10px] bg-slate-100 px-2 py-1 rounded-lg font-bold text-blue-600 hover:bg-blue-100"
                  >
                    {pieViewType === "category" ? "Pro/Perso" : "Catégories"}
                  </button>
                </div>
                <div className="flex-1 w-full h-48">
                  <ResponsiveContainer width="100%" height="100%">
                    <RePie>
                      <Pie
                        data={pieData}
                        cx="50%"
                        cy="50%"
                        innerRadius={40}
                        outerRadius={70}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {pieData.map((e, i) => (
                          <Cell
                            key={i}
                            fill={stringToColor(e.name)}
                            stroke="#fff"
                            strokeWidth={2}
                          />
                        ))}
                      </Pie>
                      <Tooltip formatter={(v) => formatCurrency(v)} />
                      <Legend
                        iconType="circle"
                        layout="horizontal"
                        verticalAlign="bottom"
                        wrapperStyle={{ fontSize: "10px" }}
                      />
                    </RePie>
                  </ResponsiveContainer>
                </div>
              </div>
              <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 min-h-[300px]">
                <h3 className="text-xs font-bold text-slate-400 uppercase mb-2 flex items-center gap-2">
                  <BarChart2 size={14} /> Journalier
                </h3>
                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={barData}>
                      <CartesianGrid
                        strokeDasharray="3 3"
                        vertical={false}
                        stroke="#f1f5f9"
                      />
                      <XAxis
                        dataKey="day"
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 10 }}
                      />
                      <Tooltip
                        cursor={{ fill: "#f8fafc" }}
                        formatter={(v, n) => [
                          formatCurrency(v),
                          n === "income" ? "Entrées" : "Sorties",
                        ]}
                      />
                      <Bar
                        dataKey="income"
                        fill="#10b981"
                        radius={[4, 4, 0, 0]}
                        stackId="a"
                      />
                      <Bar
                        dataKey="expense"
                        fill="#ef4444"
                        radius={[4, 4, 0, 0]}
                        stackId="a"
                        onClick={(data) => {
                          const dt = currentMonthTransactions.filter(
                            (t) => t.date.getDate() === parseInt(data.day)
                          );
                          setDetailModal({
                            type: "day",
                            title: `Le ${data.day} ${monthName}`,
                            total: data.income - data.expense,
                            top3: dt,
                          });
                        }}
                        cursor="pointer"
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}

          <div className="pb-safe">
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider pl-1 mb-2 mt-6">
              {activeTab === "dashboard"
                ? "Toutes les opérations"
                : `Opérations ${activeTab === "perso" ? "Perso" : "Pro"}`}
            </h3>
            {activeTab === "dashboard"
              ? currentMonthTransactions.map((t) => (
                  <TransactionRow
                    key={t.id}
                    t={t}
                    onEdit={startEdit}
                    onDelete={setDeleteId}
                  />
                ))
              : transactions
                  .filter((t) => t.category === activeTab)
                  .map((t) => (
                    <TransactionRow
                      key={t.id}
                      t={t}
                      onEdit={startEdit}
                      onDelete={setDeleteId}
                    />
                  ))}
          </div>
        </div>
      </div>

      {multiSelectModal && (
        <div className="fixed inset-0 z-[80] flex items-end sm:items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white w-full max-w-sm rounded-3xl p-6 shadow-2xl max-h-[85vh] flex flex-col">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-black text-slate-800 flex items-center gap-2">
                <Calculator className="text-blue-500" />{" "}
                {multiSelectModal.title}
              </h3>
              <button
                onClick={() => setMultiSelectModal(null)}
                className="bg-slate-100 p-2 rounded-full text-slate-500"
              >
                <X size={20} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto space-y-2 mb-4">
              {multiSelectModal.categories.map((cat, idx) => (
                <div
                  key={idx}
                  onClick={() => {
                    const nc = [...multiSelectModal.categories];
                    nc[idx].selected = !nc[idx].selected;
                    setMultiSelectModal({
                      ...multiSelectModal,
                      categories: nc,
                    });
                  }}
                  className={`flex justify-between items-center p-3 rounded-xl border-2 cursor-pointer ${
                    cat.selected
                      ? "border-blue-500 bg-blue-50"
                      : "border-transparent bg-slate-50 hover:bg-slate-100"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="w-4 h-4 rounded-full"
                      style={{
                        backgroundColor: cat.selected ? "#3b82f6" : cat.color,
                      }}
                    ></div>
                    <span
                      className={`font-bold ${
                        cat.selected ? "text-blue-900" : "text-slate-600"
                      }`}
                    >
                      {cat.name}
                    </span>
                  </div>
                  <span className="font-medium text-slate-500">
                    {formatCurrency(cat.value)}
                  </span>
                </div>
              ))}
            </div>
            <div className="bg-slate-900 text-white p-4 rounded-2xl">
              <div className="flex justify-between items-end mb-1">
                <span className="text-slate-400 text-sm">Sélectionné</span>
                <span className="text-2xl font-black text-emerald-400">
                  {formatCurrency(
                    multiSelectModal.categories
                      .filter((c) => c.selected)
                      .reduce((a, c) => a + c.value, 0)
                  )}
                </span>
              </div>
              <div className="w-full bg-white/20 h-2 rounded-full overflow-hidden">
                <div
                  className="h-full bg-emerald-500 transition-all duration-300"
                  style={{
                    width: `${
                      multiSelectModal.totalMonth > 0
                        ? (multiSelectModal.categories
                            .filter((c) => c.selected)
                            .reduce((a, c) => a + c.value, 0) /
                            multiSelectModal.totalMonth) *
                          100
                        : 0
                    }%`,
                  }}
                ></div>
              </div>
              <p className="text-right text-xs text-emerald-200 mt-1 font-bold">
                {multiSelectModal.totalMonth > 0
                  ? (
                      (multiSelectModal.categories
                        .filter((c) => c.selected)
                        .reduce((a, c) => a + c.value, 0) /
                        multiSelectModal.totalMonth) *
                      100
                    ).toFixed(1)
                  : 0}
                %
              </p>
            </div>
          </div>
        </div>
      )}

      {infoModal && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white w-full max-w-xs rounded-3xl p-6 shadow-2xl relative">
            <button
              onClick={() => setInfoModal(null)}
              className="absolute top-4 right-4 bg-slate-100 p-2 rounded-full text-slate-500"
            >
              <X size={16} />
            </button>
            <h3 className="text-xl font-bold text-slate-800 mb-4">
              {infoModal.title}
            </h3>
            {infoModal.content}
          </div>
        </div>
      )}

      {showInsightModal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-end sm:items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white w-full max-w-md rounded-3xl p-6 shadow-2xl max-h-[85vh] flex flex-col">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                <Sparkles className="text-purple-500" /> Analyse SETI
              </h3>
              <button
                onClick={() => setShowInsightModal(false)}
                className="bg-slate-100 p-2 rounded-full text-slate-500"
              >
                <X size={20} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto">
              {isAnalyzing ? (
                <div className="py-12 text-center">
                  <Loader2
                    size={40}
                    className="animate-spin mx-auto mb-4 text-purple-500"
                  />
                  <p className="text-slate-500 font-medium">SETI analyse...</p>
                </div>
              ) : aiInsight ? (
                <div className="prose prose-sm max-w-none text-slate-700">
                  {aiInsight.split("\n").map((line, i) => {
                    if (line.startsWith("### ") || line.startsWith("## "))
                      return (
                        <h3
                          key={i}
                          className="text-base font-bold text-slate-900 mt-4 mb-2"
                        >
                          {line.replace(/^#+ /, "")}
                        </h3>
                      );
                    if (line.startsWith("- ") || line.startsWith("* "))
                      return (
                        <p key={i} className="text-sm ml-2 mb-1">
                          • {line.replace(/^[-*]\s/, "")}
                        </p>
                      );
                    if (line.match(/^\d+\./))
                      return (
                        <p key={i} className="text-sm ml-2 mb-1 font-medium">
                          {line}
                        </p>
                      );
                    if (!line.trim()) return <br key={i} />;
                    return (
                      <p
                        key={i}
                        className="text-sm mb-1"
                        dangerouslySetInnerHTML={{
                          __html: line.replace(
                            /\*\*(.*?)\*\*/g,
                            "<strong>$1</strong>"
                          ),
                        }}
                      />
                    );
                  })}
                </div>
              ) : (
                <p className="text-sm text-slate-400 italic text-center py-8">
                  Aucune analyse.
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {showExportModal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white w-full max-w-sm rounded-2xl p-6 shadow-2xl">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold flex items-center gap-2">
                <FileSpreadsheet className="text-green-600" /> Exporter
              </h3>
              <button onClick={() => setShowExportModal(false)}>
                <X className="text-slate-400" />
              </button>
            </div>
            <div className="flex gap-2 mb-4 bg-slate-100 p-1 rounded-xl">
              <button
                onClick={() => setExportType("month")}
                className={`flex-1 py-2 rounded-lg text-sm font-bold ${
                  exportType === "month"
                    ? "bg-white shadow text-slate-900"
                    : "text-slate-400"
                }`}
              >
                Mois
              </button>
              <button
                onClick={() => setExportType("quarter")}
                className={`flex-1 py-2 rounded-lg text-sm font-bold ${
                  exportType === "quarter"
                    ? "bg-white shadow text-slate-900"
                    : "text-slate-400"
                }`}
              >
                Trimestre
              </button>
            </div>
            <div className="space-y-4 mb-6">
              <div>
                <label className="text-xs font-bold text-slate-400 uppercase">
                  Année
                </label>
                <select
                  value={exportYear}
                  onChange={(e) => setExportYear(parseInt(e.target.value))}
                  className="w-full bg-slate-50 border-b-2 border-slate-200 py-2 font-bold outline-none"
                >
                  {[2023, 2024, 2025, 2026].map((y) => (
                    <option key={y} value={y}>
                      {y}
                    </option>
                  ))}
                </select>
              </div>
              {exportType === "month" ? (
                <div>
                  <label className="text-xs font-bold text-slate-400 uppercase">
                    Mois
                  </label>
                  <select
                    value={exportMonth}
                    onChange={(e) => setExportMonth(parseInt(e.target.value))}
                    className="w-full bg-slate-50 border-b-2 border-slate-200 py-2 font-bold outline-none"
                  >
                    {[
                      "Jan",
                      "Fév",
                      "Mar",
                      "Avr",
                      "Mai",
                      "Jun",
                      "Jul",
                      "Aoû",
                      "Sep",
                      "Oct",
                      "Nov",
                      "Déc",
                    ].map((m, i) => (
                      <option key={i} value={i}>
                        {m}
                      </option>
                    ))}
                  </select>
                </div>
              ) : (
                <div>
                  <label className="text-xs font-bold text-slate-400 uppercase">
                    Trimestre
                  </label>
                  <select
                    value={exportQuarter}
                    onChange={(e) => setExportQuarter(parseInt(e.target.value))}
                    className="w-full bg-slate-50 border-b-2 border-slate-200 py-2 font-bold outline-none"
                  >
                    <option value={0}>T1</option>
                    <option value={1}>T2</option>
                    <option value={2}>T3</option>
                    <option value={3}>T4</option>
                  </select>
                </div>
              )}
            </div>
            <button
              onClick={handleExport}
              className="w-full bg-green-600 text-white py-3 rounded-xl font-bold shadow-lg shadow-green-200"
            >
              Télécharger CSV
            </button>
            <button
              onClick={() => setShowExportModal(false)}
              className="w-full mt-2 py-3 text-slate-400 text-sm font-bold"
            >
              Annuler
            </button>
          </div>
        </div>
      )}

      {detailModal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-end sm:items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white w-full max-w-sm rounded-3xl p-6 shadow-2xl">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="text-2xl font-black text-slate-800">
                  {detailModal.title}
                </h3>
                <p className="text-emerald-600 font-bold text-xl mt-1">
                  {formatCurrency(detailModal.total)}
                </p>
              </div>
              <button
                onClick={() => setDetailModal(null)}
                className="bg-slate-100 p-2 rounded-full text-slate-500"
              >
                <X />
              </button>
            </div>
            {detailModal.type === "category" && (
              <div className="flex gap-3 mb-6">
                <div className="flex-1 bg-blue-50 p-3 rounded-2xl text-center border border-blue-100">
                  <span className="text-xs text-blue-400 font-bold uppercase">
                    Pro
                  </span>
                  <p className="text-blue-700 font-black text-lg">
                    {formatCurrency(detailModal.pro)}
                  </p>
                </div>
                <div className="flex-1 bg-purple-50 p-3 rounded-2xl text-center border border-purple-100">
                  <span className="text-xs text-purple-400 font-bold uppercase">
                    Perso
                  </span>
                  <p className="text-purple-700 font-black text-lg">
                    {formatCurrency(detailModal.perso)}
                  </p>
                </div>
              </div>
            )}
            <h4 className="text-xs font-bold text-slate-400 uppercase mb-3">
              Détail
            </h4>
            <div className="space-y-3 max-h-60 overflow-y-auto">
              {detailModal.top3?.length > 0 ? (
                detailModal.top3.map((t, i) => (
                  <div
                    key={i}
                    className="flex justify-between items-center text-sm p-3 bg-slate-50 rounded-xl border border-slate-100"
                  >
                    <div className="flex flex-col overflow-hidden mr-2">
                      <span className="font-bold text-slate-700 truncate">
                        {t.label}
                      </span>
                      <div className="flex items-center gap-2">
                        <span
                          className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                            t.type === "income"
                              ? "bg-emerald-100 text-emerald-700"
                              : "bg-red-100 text-red-700"
                          }`}
                        >
                          {t.type === "income" ? "ENTRÉE" : "SORTIE"}
                        </span>
                        {t.subCategory && (
                          <span
                            className="px-1.5 py-0.5 rounded text-[10px]"
                            style={{
                              backgroundColor: `${stringToColor(
                                t.subCategory
                              )}20`,
                              color: stringToColor(t.subCategory),
                            }}
                          >
                            {t.subCategory}
                          </span>
                        )}
                      </div>
                    </div>
                    <span
                      className={`font-bold whitespace-nowrap ${
                        t.type === "income"
                          ? "text-emerald-600"
                          : "text-slate-900"
                      }`}
                    >
                      {t.type === "income" ? "+" : "-"}{" "}
                      {formatCurrency(t.amount)}
                    </span>
                  </div>
                ))
              ) : (
                <p className="text-sm text-slate-400 italic text-center py-4">
                  Aucune donnée.
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {showForm && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-end sm:items-center justify-center p-4 backdrop-blur-sm">
          <div
            className={`bg-white w-full max-w-md rounded-3xl p-6 shadow-2xl pb-safe border-t-8 ${
              isExpense ? "border-red-500" : "border-emerald-500"
            } max-h-[90vh] overflow-y-auto`}
          >
            <div className="flex justify-between items-center mb-6">
              <h3
                className={`text-lg font-bold flex items-center gap-2 ${textColor}`}
              >
                {editId ? <Pencil size={20} /> : <Target size={20} />}{" "}
                {editId ? "Modifier" : "Nouvelle Opération"}
              </h3>
              <button
                onClick={() => setShowForm(false)}
                className="bg-slate-100 p-2 rounded-full text-slate-500"
              >
                <X size={20} />
              </button>
            </div>
            {isProcessing && (
              <div className="flex items-center gap-2 bg-blue-50 border border-blue-100 rounded-lg px-3 py-2 mb-3">
                <Loader2 size={14} className="animate-spin text-blue-500" />
                <span className="text-xs text-blue-600 font-medium">
                  IA affine...
                </span>
              </div>
            )}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="flex bg-slate-100 p-1 rounded-xl">
                {["expense", "income"].map((type) => (
                  <button
                    type="button"
                    key={type}
                    onClick={() => setFormState({ ...formState, type })}
                    className={`flex-1 py-3 rounded-lg text-sm font-bold ${
                      formState.type === type
                        ? type === "expense"
                          ? "bg-white shadow-sm text-red-600"
                          : "bg-white shadow-sm text-emerald-600"
                        : "text-slate-400"
                    }`}
                  >
                    {type === "expense" ? "Sortie" : "Entrée"}
                  </button>
                ))}
              </div>
              <div className="flex gap-3 items-center">
                <div className="flex-1">
                  <input
                    type="number"
                    step="0.01"
                    value={formState.amount}
                    onChange={(e) =>
                      setFormState({ ...formState, amount: e.target.value })
                    }
                    className={`w-full ${bgColor} border ${borderColor} rounded-xl p-4 text-3xl font-bold outline-none ${
                      isExpense ? "text-red-900" : "text-emerald-900"
                    }`}
                    placeholder="0.00"
                  />
                </div>
                <div
                  className={`px-4 py-4 rounded-xl font-bold ${bgColor} ${textColor}`}
                >
                  MAD
                </div>
              </div>
              <input
                type="date"
                value={formState.date}
                onChange={(e) =>
                  setFormState({ ...formState, date: e.target.value })
                }
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 font-medium outline-none focus:border-blue-500"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="Libellé"
                  value={formState.label}
                  onChange={(e) =>
                    setFormState({ ...formState, label: e.target.value })
                  }
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 outline-none focus:border-blue-500"
                />
                <input
                  type="text"
                  placeholder="Sous-catégorie"
                  value={formState.subCategory}
                  onChange={(e) =>
                    setFormState({ ...formState, subCategory: e.target.value })
                  }
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 outline-none focus:border-blue-500"
                />
              </div>
              <textarea
                placeholder="Note..."
                value={formState.note}
                onChange={(e) =>
                  setFormState({ ...formState, note: e.target.value })
                }
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 outline-none focus:border-blue-500 h-20 text-sm"
              />
              <div className="flex gap-3">
                {["perso", "pro"].map((cat) => (
                  <button
                    type="button"
                    key={cat}
                    onClick={() =>
                      setFormState({ ...formState, category: cat })
                    }
                    className={`flex-1 py-3 rounded-xl border-2 font-bold uppercase text-sm flex items-center justify-center gap-2 ${
                      formState.category === cat
                        ? cat === "pro"
                          ? "border-blue-600 bg-blue-50 text-blue-700"
                          : "border-slate-800 bg-slate-800 text-white"
                        : "border-slate-100 text-slate-400"
                    }`}
                  >
                    {cat === "pro" ? (
                      <Briefcase size={16} />
                    ) : (
                      <User size={16} />
                    )}{" "}
                    {cat}
                  </button>
                ))}
              </div>
              <div className="flex justify-between mb-4">
                {["need", "love", "waste"].map((f) => (
                  <button
                    type="button"
                    key={f}
                    onClick={() => setFormState({ ...formState, feeling: f })}
                    className={`flex flex-col items-center gap-1 p-2 rounded-xl border-2 ${
                      formState.feeling === f
                        ? "border-blue-500 bg-blue-50"
                        : "border-transparent hover:bg-slate-50"
                    }`}
                  >
                    {f === "need" && (
                      <ShieldCheck
                        size={24}
                        className={
                          formState.feeling === f
                            ? "text-blue-500"
                            : "text-slate-300"
                        }
                      />
                    )}
                    {f === "love" && (
                      <Heart
                        size={24}
                        className={
                          formState.feeling === f
                            ? "text-pink-500"
                            : "text-slate-300"
                        }
                      />
                    )}
                    {f === "waste" && (
                      <Frown
                        size={24}
                        className={
                          formState.feeling === f
                            ? "text-orange-500"
                            : "text-slate-300"
                        }
                      />
                    )}
                    <span className="text-[10px] font-bold text-slate-500 uppercase">
                      {f === "need"
                        ? "Besoin"
                        : f === "love"
                        ? "Kiff"
                        : "Regret"}
                    </span>
                  </button>
                ))}
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full text-white py-4 rounded-xl font-bold shadow-xl hover:opacity-90 disabled:opacity-50 ${btnColor}`}
              >
                {isSubmitting ? "..." : "Valider"}
              </button>
            </form>
          </div>
        </div>
      )}

      {showBudgetEdit && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white w-full max-w-sm rounded-2xl p-6 shadow-2xl">
            <h3 className="text-lg font-bold text-slate-800 mb-6">
              Paramètres
            </h3>
            <label className="block text-xs font-bold text-slate-400 uppercase mb-1">
              Budget Perso (MAD)
            </label>
            <input
              type="number"
              value={tempBudget}
              onChange={(e) => setTempBudget(e.target.value)}
              className="w-full border-b-2 border-slate-200 text-xl font-bold py-2 mb-4 outline-none focus:border-blue-500"
              placeholder="20000"
            />
            <label className="block text-xs font-bold text-slate-400 uppercase mb-1">
              Budget Pro (MAD)
            </label>
            <input
              type="number"
              value={tempProBudget}
              onChange={(e) => setTempProBudget(e.target.value)}
              className="w-full border-b-2 border-slate-200 text-xl font-bold py-2 mb-4 outline-none focus:border-blue-500"
              placeholder="15000"
            />
            <label className="block text-xs font-bold text-slate-400 uppercase mb-1">
              Taxes Pro (%)
            </label>
            <input
              type="number"
              value={tempTaxRate}
              onChange={(e) => setTempTaxRate(e.target.value)}
              className="w-full border-b-2 border-slate-200 text-xl font-bold py-2 mb-4 outline-none focus:border-blue-500"
              placeholder="20"
            />
            <div className="border-t border-slate-100 my-4 pt-4">
              <label className="block text-xs font-bold text-blue-500 uppercase mb-1 flex items-center gap-1">
                <Key size={12} /> Clé API Gemini
              </label>
              <input
                type="text"
                value={tempApiKey}
                onChange={(e) => setTempApiKey(e.target.value)}
                className="w-full border-b-2 border-blue-100 text-sm py-2 mb-1 outline-none focus:border-blue-500"
                placeholder="Clé API"
              />
              <p className="text-[10px] text-slate-400">
                Gratuit sur{" "}
                <a
                  href="https://aistudio.google.com/app/apikey"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-blue-500"
                >
                  Google AI Studio
                </a>
                .
              </p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setShowBudgetEdit(false)}
                className="flex-1 py-3 rounded-xl bg-slate-100 font-bold text-slate-500"
              >
                Annuler
              </button>
              <button
                onClick={handleSaveBudget}
                className="flex-1 py-3 rounded-xl bg-blue-600 text-white font-bold shadow-lg shadow-blue-200"
              >
                Enregistrer
              </button>
            </div>
          </div>
        </div>
      )}

      {deleteId && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white w-full max-w-xs rounded-2xl p-6 text-center shadow-2xl">
            <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <AlertTriangle className="text-red-600" />
            </div>
            <h3 className="font-bold text-lg mb-2">Supprimer ?</h3>
            <div className="flex gap-2 mt-4">
              <button
                onClick={() => setDeleteId(null)}
                className="flex-1 py-2 bg-slate-100 rounded-lg font-bold text-slate-600"
              >
                Non
              </button>
              <button
                onClick={confirmDelete}
                className="flex-1 py-2 bg-red-500 text-white rounded-lg font-bold shadow-lg shadow-red-200"
              >
                Oui
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
