"use client";

import { useMemo, useState } from "react";

type FormData = {
  gender: string;
  age: string;
  income: string;
  region: string;
  family: string;
  frequency: string;
  habits: string[];
  categories: string[];
  objective: string;
};

const initialForm: FormData = {
  gender: "Feminino",
  age: "35 a 44 anos",
  income: "R$ 4 mil a R$ 7 mil",
  region: "Interior / cidade média",
  family: "Casal com filhos",
  frequency: "Semanal",
  habits: ["Busca promoções", "Planeja a compra"],
  categories: ["Mercearia", "Hortifruti"],
  objective: "Aumentar o ticket médio",
};

const habits = ["Busca promoções", "Planeja a compra", "Compra por impulso", "Prefere marcas conhecidas", "Usa WhatsApp", "Compra pelo app"];
const categories = ["Mercearia", "Hortifruti", "Açougue", "Limpeza", "Bebidas", "Higiene e beleza"];

export default function Home() {
  const [form, setForm] = useState(initialForm);
  const [persona, setPersona] = useState<ReturnType<typeof buildPersona> | null>(null);
  const [copied, setCopied] = useState(false);
  const completed = useMemo(() => Object.values(form).filter((value) => Array.isArray(value) ? value.length : value).length, [form]);

  function toggle(key: "habits" | "categories", value: string) {
    setForm((current) => ({ ...current, [key]: current[key].includes(value) ? current[key].filter((item) => item !== value) : [...current[key], value] }));
  }

  function generate(event: React.FormEvent) {
    event.preventDefault();
    setPersona(buildPersona(form));
    setTimeout(() => document.querySelector("#resultado")?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
  }

  async function copyPersona() {
    if (!persona) return;
    await navigator.clipboard.writeText(`${persona.name}, ${persona.age}\n${persona.summary}\n\nMotivações: ${persona.motivations.join(", ")}\nBarreiras: ${persona.barriers.join(", ")}\nMensagem: ${persona.message}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#inicio" aria-label="Guedes Personas — início"><span className="brand-mark">G</span><span>Guedes <b>Personas</b></span></a>
        <div className="demo-pill"><span /> Versão demonstrativa</div>
      </header>

      <section className="hero" id="inicio">
        <div>
          <p className="eyebrow">Estratégia de marketing mais humana</p>
          <h1>Transforme dados em<br/><em>histórias que vendem.</em></h1>
          <p className="hero-copy">Crie personas completas para campanhas do varejo supermercadista em poucos minutos.</p>
        </div>
        <div className="hero-stat"><strong>01</strong><span>persona estratégica<br/>pronta para o briefing</span></div>
      </section>

      <section className="workspace">
        <form className="form-card" onSubmit={generate}>
          <div className="card-heading">
            <div><span className="step">01</span><h2>Perfil essencial</h2><p>Conte o que você já sabe sobre este consumidor.</p></div>
            <span className="progress">{completed}/9 preenchidos</span>
          </div>

          <div className="fields-grid">
            <Field label="Gênero"><Select value={form.gender} onChange={(v) => setForm({...form, gender:v})} options={["Feminino", "Masculino", "Não especificar"]}/></Field>
            <Field label="Faixa etária"><Select value={form.age} onChange={(v) => setForm({...form, age:v})} options={["18 a 24 anos", "25 a 34 anos", "35 a 44 anos", "45 a 59 anos", "60 anos ou mais"]}/></Field>
            <Field label="Renda familiar"><Select value={form.income} onChange={(v) => setForm({...form, income:v})} options={["Até R$ 3 mil", "R$ 4 mil a R$ 7 mil", "R$ 8 mil a R$ 12 mil", "Acima de R$ 12 mil"]}/></Field>
            <Field label="Tipo de região"><Select value={form.region} onChange={(v) => setForm({...form, region:v})} options={["Capital / região metropolitana", "Interior / cidade média", "Cidade pequena", "Área rural"]}/></Field>
            <Field label="Composição familiar"><Select value={form.family} onChange={(v) => setForm({...form, family:v})} options={["Mora sozinho(a)", "Casal sem filhos", "Casal com filhos", "Família multigeracional"]}/></Field>
            <Field label="Frequência de compra"><Select value={form.frequency} onChange={(v) => setForm({...form, frequency:v})} options={["Diária", "Semanal", "Quinzenal", "Mensal"]}/></Field>
          </div>

          <ChoiceGroup label="Hábitos de consumo" hint="Escolha quantos quiser" options={habits} selected={form.habits} onToggle={(v) => toggle("habits", v)} />
          <ChoiceGroup label="Categorias prioritárias" hint="Até 3 é o ideal" options={categories} selected={form.categories} onToggle={(v) => toggle("categories", v)} />

          <Field label="Objetivo da campanha">
            <Select value={form.objective} onChange={(v) => setForm({...form, objective:v})} options={["Aumentar o ticket médio", "Atrair novos clientes", "Fidelizar clientes", "Divulgar ofertas", "Estimular uma categoria"]}/>
          </Field>

          <button className="generate" type="submit"><span>Gerar minha persona</span><b>→</b></button>
          <p className="privacy">🔒 Nenhum dado pessoal real é necessário ou armazenado.</p>
        </form>

        <aside className={`result-card ${persona ? "has-result" : ""}`} id="resultado" aria-live="polite">
          {!persona ? <EmptyResult /> : (
            <div className="persona">
              <div className="result-top"><span className="step light">02</span><span>Persona gerada</span><button onClick={copyPersona}>{copied ? "Copiado!" : "Copiar"}</button></div>
              <div className="identity">
                <div className="avatar">{persona.initials}</div>
                <div><p>CONSUMIDORA PRINCIPAL</p><h2>{persona.name}</h2><span>{persona.age} · {persona.occupation}</span></div>
              </div>
              <blockquote>“{persona.quote}”</blockquote>
              <p className="summary">{persona.summary}</p>
              <div className="mini-grid"><Info title="Motivações" items={persona.motivations}/><Info title="Barreiras" items={persona.barriers}/></div>
              <Info title="Comportamento de compra" items={persona.behavior}/>
              <div className="campaign"><span>Mensagem recomendada</span><p>{persona.message}</p></div>
              <button className="secondary" onClick={() => setPersona(buildPersona(form, true))}>↻ Gerar outra variação</button>
              <p className="fiction">Persona fictícia criada para fins estratégicos.</p>
            </div>
          )}
        </aside>
      </section>

      <footer><span>GUEDES PERSONAS</span><p>Feito para transformar informação em conexão.</p><small>DEMONSTRAÇÃO · 2026</small></footer>
    </main>
  );
}

function Field({label, children}:{label:string; children:React.ReactNode}) { return <label className="field"><span>{label}</span>{children}</label> }
function Select({value,onChange,options}:{value:string;onChange:(v:string)=>void;options:string[]}) { return <select value={value} onChange={(e)=>onChange(e.target.value)}>{options.map(o=><option key={o}>{o}</option>)}</select> }
function ChoiceGroup({label,hint,options,selected,onToggle}:{label:string;hint:string;options:string[];selected:string[];onToggle:(v:string)=>void}) { return <div className="choice-group"><div className="choice-label"><span>{label}</span><small>{hint}</small></div><div className="chips">{options.map(o=><button type="button" key={o} className={selected.includes(o)?"selected":""} onClick={()=>onToggle(o)}><i>{selected.includes(o)?"✓":"+"}</i>{o}</button>)}</div></div> }
function EmptyResult() { return <div className="empty"><div className="portrait"><span>G</span></div><p className="eyebrow">Sua próxima história começa aqui</p><h2>A persona aparecerá neste espaço.</h2><p>Preencha as informações ao lado e descubra quem está por trás do carrinho de compras.</p><div className="preview-lines"><i/><i/><i/></div></div> }
function Info({title,items}:{title:string;items:string[]}) { return <div className="info"><h3>{title}</h3><ul>{items.map(item=><li key={item}>{item}</li>)}</ul></div> }

function buildPersona(form: FormData, alternate = false) {
  const female = form.gender === "Feminino";
  const names = female ? (alternate ? ["Renata Nogueira", "Camila Rocha"] : ["Patrícia Alves", "Juliana Martins"]) : ["Ricardo Santos", "Marcos Oliveira"];
  const name = names[Math.floor(Math.random()*names.length)];
  const ageMatch = form.age.match(/\d+/g) || ["38"];
  const min = Number(ageMatch[0]); const max = Number(ageMatch[1] || ageMatch[0]);
  const age = Math.round((min + max) / 2) + (alternate ? 1 : 0);
  const planner = form.habits.includes("Planeja a compra");
  const promo = form.habits.includes("Busca promoções");
  const whatsapp = form.habits.includes("Usa WhatsApp");
  const occupation = form.income.includes("4 mil") ? "Assistente administrativa" : form.income.includes("Até") ? "Atendente comercial" : "Coordenadora comercial";
  const first = name.split(" ")[0];
  return {
    name, age, occupation, initials: name.split(" ").map(n=>n[0]).join(""),
    quote: promo ? "Eu comparo, planejo e aproveito quando a oferta realmente vale a pena." : "Quero resolver a compra com qualidade, praticidade e sem perder tempo.",
    summary: `${first} vive em uma ${form.region.toLowerCase()} e faz compras com frequência ${form.frequency.toLowerCase()}. ${form.family === "Casal com filhos" ? "Divide a rotina com a família e organiza a despensa pensando nas necessidades de todos." : "Organiza a casa de forma prática e valoriza escolhas que simplificam sua semana."} Sua renda familiar está na faixa de ${form.income.toLowerCase()}, por isso equilibra qualidade, conveniência e orçamento.`,
    motivations: [promo ? "Economizar sem abrir mão da qualidade" : "Encontrar produtos de confiança", `Resolver a compra ${form.frequency.toLowerCase()} com agilidade`, `Boas opções em ${form.categories.slice(0,2).join(" e ").toLowerCase()}`],
    barriers: ["Promoções com regras pouco claras", "Filas e dificuldade para localizar produtos", "Falta de confiança em marcas desconhecidas"],
    behavior: [planner ? "Prepara uma lista antes de sair" : "Decide parte da compra na loja", promo ? "Compara preços e encartes" : "Prioriza marcas conhecidas", whatsapp ? "Recebe e compartilha ofertas pelo WhatsApp" : "Prefere comunicação direta e visual"],
    message: form.objective === "Aumentar o ticket médio" ? `“Leve mais para a semana e economize de verdade”: combine ${form.categories.slice(0,2).join(" + ").toLowerCase()} em ofertas simples, com benefício imediato.` : `Destaque ${form.categories[0]?.toLowerCase() || "produtos essenciais"} com uma oferta clara, útil para a rotina e fácil de aproveitar.`
  };
}
