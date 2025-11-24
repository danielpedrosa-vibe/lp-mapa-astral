"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

// Stars Background Component
function StarsBackground() {
  const [stars, setStars] = useState<Array<{left: number, top: number, delay: number}>>([]);

  useEffect(() => {
    setStars(
      [...Array(25)].map(() => ({
        left: Math.random() * 100,
        top: Math.random() * 100,
        delay: Math.random() * 3,
      }))
    );
  }, []);

  return (
    <div className="stars-container">
      {stars.map((star, i) => (
        <div
          key={i}
          className="star"
          style={{
            left: `${star.left}%`,
            top: `${star.top}%`,
            animationDelay: `${star.delay}s`,
          }}
        />
      ))}
    </div>
  );
}

type DropdownOption = { value: string; label?: string };

type NumberDropdownProps = {
  name: string;
  value: string;
  placeholder: string;
  options: DropdownOption[];
  onChangeValue: (name: string, value: string) => void;
};

function NumberDropdown({ name, value, placeholder, options, onChangeValue }: NumberDropdownProps) {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const selectedLabel = options.find((opt) => opt.value === value)?.label ?? value;

  return (
    <div className="relative" ref={wrapperRef}>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full px-3 py-2.5 border-2 border-gray-300 rounded-xl focus:border-vibrant-gold focus:outline-none transition-colors text-night-blue bg-white flex items-center justify-between"
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <span>{selectedLabel || placeholder}</span>
        <span className="text-night-blue/70">▾</span>
      </button>
      {open && (
        <div className="absolute z-20 mt-1 w-full max-h-48 overflow-y-auto bg-white border-2 border-gray-200 rounded-xl shadow-lg">
          <ul role="listbox" aria-label={placeholder} className="divide-y divide-gray-100">
            {options.map((option) => (
              <li key={option.value}>
                <button
                  type="button"
                  onClick={() => {
                    onChangeValue(name, option.value);
                    setOpen(false);
                  }}
                  className="w-full text-left px-3 py-2 hover:bg-gray-100 focus:bg-gray-100 focus:outline-none"
                  role="option"
                  aria-selected={value === option.value}
                >
                  {option.label ?? option.value}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

type CidadeAutocompleteProps = {
  value: string;
  estado: string;
  onChange: (value: string) => void;
  placeholder?: string;
};

function CidadeAutocomplete({ value, estado, onChange, placeholder = "Cidade" }: CidadeAutocompleteProps) {
  const [open, setOpen] = useState(false);
  const [cidades, setCidades] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Buscar cidades quando o estado mudar
  useEffect(() => {
    if (!estado) {
      setCidades([]);
      return;
    }

    const fetchCidades = async () => {
      setLoading(true);
      try {
        const response = await fetch(`/api/cidades/${estado}`);
        if (response.ok) {
          const data = await response.json();
          setCidades(data);
        }
      } catch (error) {
        console.error('Erro ao buscar cidades:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCidades();
  }, [estado]);

  // Limpar cidade quando o estado mudar
  const prevEstadoRef = useRef(estado);
  useEffect(() => {
    if (prevEstadoRef.current && prevEstadoRef.current !== estado && value) {
      onChange("");
    }
    prevEstadoRef.current = estado;
  }, [estado, value, onChange]);

  const cidadesFiltradas = cidades.filter(cidade =>
    cidade.toLowerCase().includes(value.toLowerCase())
  );

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.value);
    setOpen(true);
  };

  const handleSelectCidade = (cidade: string) => {
    onChange(cidade);
    setOpen(false);
  };

  return (
    <div className="relative" ref={wrapperRef}>
      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={handleInputChange}
        onFocus={() => setOpen(true)}
        disabled={!estado}
        required
        className="w-full px-4 py-2.5 border-2 border-gray-300 rounded-xl focus:border-vibrant-gold focus:outline-none transition-colors text-night-blue disabled:bg-gray-100 disabled:cursor-not-allowed"
        placeholder={!estado ? "Selecione o estado" : placeholder}
      />
      {open && estado && (
        <div className="absolute z-20 mt-1 w-full max-h-48 overflow-y-auto bg-white border-2 border-gray-200 rounded-xl shadow-lg">
          <ul className="divide-y divide-gray-100">
            {loading ? (
              <li className="px-3 py-2 text-gray-500 text-center">Carregando cidades...</li>
            ) : cidadesFiltradas.length === 0 ? (
              <li className="px-3 py-2 text-gray-500 text-center">
                {cidades.length === 0 ? "Nenhuma cidade disponível" : "Nenhuma cidade encontrada"}
              </li>
            ) : (
              cidadesFiltradas.map((cidade) => (
                <li key={cidade}>
                  <button
                    type="button"
                    onClick={() => handleSelectCidade(cidade)}
                    className="w-full text-left px-3 py-2 hover:bg-gray-100 focus:bg-gray-100 focus:outline-none text-night-blue"
                  >
                    {cidade}
                  </button>
                </li>
              ))
            )}
          </ul>
        </div>
      )}
    </div>
  );
}

export default function FormsRevolucaoSolar() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    nomeCompleto: "",
    email: "",
    telefone: "",
    dia: "",
    mes: "",
    ano: "",
    horario: "",
    cidade: "",
    estado: "",
    pais: "Brasil",
    anoPrevisao: "",
    cidadeAniversario: "",
    estadoAniversario: "",
    idioma: "Português",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  // Gerar arrays para dropdowns
  const dias = Array.from({ length: 31 }, (_, i) => i + 1);
  const anos = Array.from({ length: 100 }, (_, i) => new Date().getFullYear() - i);
  const meses = [
    { value: "01", label: "Janeiro" },
    { value: "02", label: "Fevereiro" },
    { value: "03", label: "Março" },
    { value: "04", label: "Abril" },
    { value: "05", label: "Maio" },
    { value: "06", label: "Junho" },
    { value: "07", label: "Julho" },
    { value: "08", label: "Agosto" },
    { value: "09", label: "Setembro" },
    { value: "10", label: "Outubro" },
    { value: "11", label: "Novembro" },
    { value: "12", label: "Dezembro" },
  ];

  const anosPrevisao = [
    { value: "2026", label: "2026" },
    { value: "2027", label: "2027" },
    { value: "2028", label: "2028" },
    { value: "2029", label: "2029" },
    { value: "2030", label: "2030" },
  ];

  const estados = [
    { value: "AC", label: "AC - Acre" },
    { value: "AL", label: "AL - Alagoas" },
    { value: "AP", label: "AP - Amapá" },
    { value: "AM", label: "AM - Amazonas" },
    { value: "BA", label: "BA - Bahia" },
    { value: "CE", label: "CE - Ceará" },
    { value: "DF", label: "DF - Distrito Federal" },
    { value: "ES", label: "ES - Espírito Santo" },
    { value: "GO", label: "GO - Goiás" },
    { value: "MA", label: "MA - Maranhão" },
    { value: "MT", label: "MT - Mato Grosso" },
    { value: "MS", label: "MS - Mato Grosso do Sul" },
    { value: "MG", label: "MG - Minas Gerais" },
    { value: "PA", label: "PA - Pará" },
    { value: "PB", label: "PB - Paraíba" },
    { value: "PR", label: "PR - Paraná" },
    { value: "PE", label: "PE - Pernambuco" },
    { value: "PI", label: "PI - Piauí" },
    { value: "RJ", label: "RJ - Rio de Janeiro" },
    { value: "RN", label: "RN - Rio Grande do Norte" },
    { value: "RS", label: "RS - Rio Grande do Sul" },
    { value: "RO", label: "RO - Rondônia" },
    { value: "RR", label: "RR - Roraima" },
    { value: "SC", label: "SC - Santa Catarina" },
    { value: "SP", label: "SP - São Paulo" },
    { value: "SE", label: "SE - Sergipe" },
    { value: "TO", label: "TO - Tocantins" },
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleDropdownChange = (name: string, value: string) => {
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const preencherDadosTeste = () => {
    setFormData({
      nomeCompleto: "Maria Santos",
      email: "maria.santos@exemplo.com",
      telefone: "(21) 98888-7777",
      dia: "20",
      mes: "06",
      ano: "1985",
      horario: "10:15",
      cidade: "Rio de Janeiro",
      estado: "RJ",
      pais: "Brasil",
      anoPrevisao: "2026",
      cidadeAniversario: "Salvador",
      estadoAniversario: "BA",
      idioma: "Português",
    });
    toast.success("Dados de teste preenchidos!");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const orderData = {
      full_name: formData.nomeCompleto,
      email: formData.email,
      phone: formData.telefone,
      birth_day: formData.dia,
      birth_month: formData.mes,
      birth_year: formData.ano,
      birth_time: formData.horario,
      birth_city: formData.cidade,
      birth_state: formData.estado,
      birth_country: formData.pais,
      prediction_year: formData.anoPrevisao,
      anniversary_city: formData.cidadeAniversario,
      anniversary_state: formData.estadoAniversario,
      language: formData.idioma,
    };

    const { error } = await supabase
      .from('revolucao_solar_orders') // Updated table name
      .insert([orderData]);

    if (error) {
      console.error("Erro ao salvar pedido:", error);
      toast.error("Erro ao enviar pedido. Tente novamente.");
      setIsSubmitting(false);
    } else {
      toast.success("Pedido de Revolução Solar enviado com sucesso!");

      // Redirecionar para página de agradecimento
      setTimeout(() => {
        router.push("/obrigado?tipo=revolucao-solar");
      }, 1000);
    }
  };

  const isFormValid = () => {
    return (
      formData.nomeCompleto &&
      formData.email &&
      formData.telefone &&
      formData.dia &&
      formData.mes &&
      formData.ano &&
      formData.horario &&
      formData.cidade &&
      formData.estado &&
      formData.pais &&
      formData.anoPrevisao &&
      formData.cidadeAniversario &&
      formData.estadoAniversario &&
      formData.idioma
    );
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-deep-purple via-night-blue to-black relative overflow-hidden">
      <StarsBackground />

      <div className="relative z-10 container mx-auto px-4 py-4 md:py-6">
        {/* Header */}
        <div className="text-center mb-6 md:mb-8">
          <div className="text-4xl md:text-5xl mb-4 animate-float">
            <span role="img" aria-label="sol">☀️</span>
          </div>
          <h1 className="font-playfair text-3xl md:text-4xl font-bold text-white mb-3">
            Solicite Sua Revolução Solar
          </h1>
          <p className="text-white/80 text-sm md:text-base max-w-2xl mx-auto">
            Preencha seus dados de nascimento para receber sua revolução solar completa e personalizada
          </p>
        </div>

        {/* Form Container */}
        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-2xl shadow-2xl p-5 md:p-6 border-2 border-vibrant-gold/30">
            {/* Botão de Teste */}
            <div className="mb-4 flex justify-end">
              <button
                type="button"
                onClick={preencherDadosTeste}
                className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors text-sm"
              >
                🧪 Preencher com dados de teste
              </button>
            </div>

            <form onSubmit={handleSubmit} className="grid gap-2 md:gap-3 md:grid-cols-2">
              {/* Nome Completo */}
              <div className="md:col-span-2">
                <label htmlFor="nomeCompleto" className="block text-sm font-semibold text-night-blue mb-2">
                  Nome Completo *
                </label>
                <input
                  type="text"
                  id="nomeCompleto"
                  name="nomeCompleto"
                  value={formData.nomeCompleto}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2.5 border-2 border-gray-300 rounded-xl focus:border-vibrant-gold focus:outline-none transition-colors text-night-blue"
                  placeholder="Digite seu nome completo"
                />
              </div>

              {/* Email */}
              <div className="md:col-span-2">
                <label htmlFor="email" className="block text-sm font-semibold text-night-blue mb-2">
                  E-mail *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2.5 border-2 border-gray-300 rounded-xl focus:border-vibrant-gold focus:outline-none transition-colors text-night-blue"
                  placeholder="seuemail@exemplo.com"
                />
                <p className="mt-1.5 text-xs text-vibrant-gold font-medium">
                  ⚠️ Use o mesmo e-mail da sua compra na Kiwify
                </p>
              </div>

              {/* Telefone */}
              <div className="md:col-span-2">
                <label htmlFor="telefone" className="block text-sm font-semibold text-night-blue mb-2">
                  Telefone *
                </label>
                <input
                  type="tel"
                  id="telefone"
                  name="telefone"
                  value={formData.telefone}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2.5 border-2 border-gray-300 rounded-xl focus:border-vibrant-gold focus:outline-none transition-colors text-night-blue"
                  placeholder="(00) 00000-0000"
                />
              </div>

              {/* Data de Nascimento */}
              <div className="md:col-span-2">
                <label className="block text-sm font-semibold text-night-blue mb-2">
                  Data de Nascimento *
                </label>
                <div className="grid grid-cols-3 gap-2 md:gap-3">
                  <NumberDropdown
                    name="dia"
                    value={formData.dia}
                    placeholder="Dia"
                    options={dias.map((dia) => ({ value: dia.toString().padStart(2, "0") }))}
                    onChangeValue={handleDropdownChange}
                  />
                  <NumberDropdown
                    name="mes"
                    value={formData.mes}
                    placeholder="Mês"
                    options={meses.map((mes) => ({ value: mes.value, label: mes.label }))}
                    onChangeValue={handleDropdownChange}
                  />
                  <NumberDropdown
                    name="ano"
                    value={formData.ano}
                    placeholder="Ano"
                    options={anos.map((ano) => ({ value: ano.toString() }))}
                    onChangeValue={handleDropdownChange}
                  />
                </div>
              </div>

              {/* Horário de Nascimento */}
              <div>
                <label htmlFor="horario" className="block text-sm font-semibold text-night-blue mb-2">
                  Horário de Nascimento *
                </label>
                <input
                  type="time"
                  id="horario"
                  name="horario"
                  value={formData.horario}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2.5 border-2 border-gray-300 rounded-xl focus:border-vibrant-gold focus:outline-none transition-colors text-night-blue"
                />
                <p className="text-xs text-gray-600 mt-1">
                  ⚠️ Importante: Use o horário EXATO conforme consta na certidão de nascimento
                </p>
              </div>

              {/* Local de Nascimento */}
              <div className="md:col-span-2">
                <label className="block text-sm font-semibold text-night-blue mb-2">
                  Local de Nascimento *
                </label>
                <div className="grid md:grid-cols-3 gap-2 md:gap-3">
                  <CidadeAutocomplete
                    value={formData.cidade}
                    estado={formData.estado}
                    onChange={(value) => setFormData({ ...formData, cidade: value })}
                    placeholder="Cidade"
                  />
                  <NumberDropdown
                    name="estado"
                    value={formData.estado}
                    placeholder="Estado"
                    options={estados}
                    onChangeValue={handleDropdownChange}
                  />
                  <input
                    type="text"
                    id="pais"
                    name="pais"
                    value={formData.pais}
                    readOnly
                    className="w-full px-4 py-2.5 border-2 border-gray-300 rounded-xl text-night-blue bg-gray-100 cursor-not-allowed"
                    placeholder="País"
                  />
                </div>
              </div>

              {/* Idioma */}
              <div className="relative md:col-span-2">
                <label htmlFor="idioma" className="block text-sm font-semibold text-night-blue mb-2">
                  Idioma da Revolução Solar *
                </label>
                <input
                  type="text"
                  id="idioma"
                  name="idioma"
                  value={formData.idioma}
                  readOnly
                  className="w-full px-4 py-2.5 border-2 border-gray-300 rounded-xl text-night-blue bg-gray-100 cursor-not-allowed"
                  placeholder="Idioma"
                />
              </div>

              {/* Divider */}
              <div className="md:col-span-2 border-t-2 border-dashed border-gray-300"></div>

              {/* Ano da Previsão */}
              <div className="md:col-span-2">
                <label className="block text-sm font-semibold text-night-blue mb-2">
                  Ano da Previsão *
                </label>
                <NumberDropdown
                  name="anoPrevisao"
                  value={formData.anoPrevisao}
                  placeholder="Selecione o ano"
                  options={anosPrevisao}
                  onChangeValue={handleDropdownChange}
                />
              </div>

              {/* Local onde passou o aniversário */}
              <div className="md:col-span-2">
                <label className="block text-sm font-semibold text-night-blue mb-2">
                  Local onde passou o aniversário *
                </label>
                <div className="grid md:grid-cols-2 gap-2 md:gap-3">
                  <CidadeAutocomplete
                    value={formData.cidadeAniversario}
                    estado={formData.estadoAniversario}
                    onChange={(value) => setFormData({ ...formData, cidadeAniversario: value })}
                    placeholder="Cidade"
                  />
                  <NumberDropdown
                    name="estadoAniversario"
                    value={formData.estadoAniversario}
                    placeholder="Estado"
                    options={estados}
                    onChangeValue={handleDropdownChange}
                  />
                </div>
                <p className="text-xs text-gray-600 mt-1">
                  ℹ️ Selecione primeiro o estado para listar as cidades disponíveis
                </p>
              </div>

              {/* Divider */}
              <div className="md:col-span-2 border-t-2 border-dashed border-gray-300"></div>

              {/* Info Box */}
              <div className="md:col-span-2 bg-gradient-to-r from-mystic-purple/10 to-deep-purple/10 border-l-4 border-mystic-purple p-3 rounded-r-xl">
                <p className="text-sm text-gray-700">
                  <strong>✨ Após o envio:</strong> Você receberá sua Revolução Solar completa em até 48 horas úteis no email cadastrado no pagamento.
                </p>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={!isFormValid() || isSubmitting}
                className={`w-full md:col-span-2 py-3 px-6 rounded-xl font-bold text-lg transition-all duration-300 ${
                  isFormValid() && !isSubmitting
                    ? "bg-gradient-to-r from-vibrant-gold via-yellow-400 to-vibrant-gold text-black hover:scale-105 hover:shadow-2xl active:scale-95 cursor-pointer"
                    : "bg-gray-300 text-gray-500 cursor-not-allowed"
                }`}
              >
                {isSubmitting ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="animate-spin">⏳</span> Enviando...
                  </span>
                ) : (
                  <span>☀️ Enviar Dados da Revolução Solar</span>
                )}
              </button>

              {/* Required Fields Note */}
              <p className="md:col-span-2 text-xs text-gray-500 text-center">
                * Todos os campos são obrigatórios
              </p>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}