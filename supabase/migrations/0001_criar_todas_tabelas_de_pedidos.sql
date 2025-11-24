-- ============================================================
-- CRIAÇÃO DAS TABELAS DE PEDIDOS ASTROLÓGICOS
-- ============================================================
-- Cria as 3 tabelas de pedidos já com a estrutura correta:
-- - user_id opcional (nullable) para permitir pedidos anônimos
-- - Políticas de RLS que permitem INSERT anônimo
-- ============================================================

-- ============================================================
-- TABELA: mapa_astral_orders
-- ============================================================

CREATE TABLE IF NOT EXISTS public.mapa_astral_orders (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE, -- Nullable para permitir pedidos anônimos

  -- Dados de Contato
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,

  -- Dados de Nascimento
  birth_day TEXT NOT NULL,
  birth_month TEXT NOT NULL,
  birth_year TEXT NOT NULL,
  birth_time TEXT NOT NULL,
  birth_city TEXT NOT NULL,
  birth_state TEXT NOT NULL,
  birth_country TEXT NOT NULL DEFAULT 'Brasil',

  -- Configurações do Pedido
  language TEXT NOT NULL DEFAULT 'Português',

  -- Status e Datas
  status TEXT NOT NULL DEFAULT 'pending', -- pending, processing, completed, failed
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Habilitar RLS
ALTER TABLE public.mapa_astral_orders ENABLE ROW LEVEL SECURITY;

-- Políticas RLS
CREATE POLICY "Anyone can insert mapa astral orders"
  ON public.mapa_astral_orders
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Users can view their own mapa astral orders"
  ON public.mapa_astral_orders
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can update their own mapa astral orders"
  ON public.mapa_astral_orders
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own mapa astral orders"
  ON public.mapa_astral_orders
  FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);


-- ============================================================
-- TABELA: revolucao_solar_orders
-- ============================================================

CREATE TABLE IF NOT EXISTS public.revolucao_solar_orders (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE, -- Nullable para permitir pedidos anônimos

  -- Dados de Contato
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,

  -- Dados de Nascimento (Natal)
  birth_day TEXT NOT NULL,
  birth_month TEXT NOT NULL,
  birth_year TEXT NOT NULL,
  birth_time TEXT NOT NULL,
  birth_city TEXT NOT NULL,
  birth_state TEXT NOT NULL,
  birth_country TEXT NOT NULL DEFAULT 'Brasil',

  -- Dados da Previsão (Revolução Solar)
  prediction_year TEXT NOT NULL,
  anniversary_city TEXT NOT NULL,
  anniversary_state TEXT NOT NULL,

  -- Configurações do Pedido
  language TEXT NOT NULL DEFAULT 'Português',

  -- Status e Datas
  status TEXT NOT NULL DEFAULT 'pending',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Habilitar RLS
ALTER TABLE public.revolucao_solar_orders ENABLE ROW LEVEL SECURITY;

-- Políticas RLS
CREATE POLICY "Anyone can insert revolucao solar orders"
  ON public.revolucao_solar_orders
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Users can view their own revolucao solar orders"
  ON public.revolucao_solar_orders
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can update their own revolucao solar orders"
  ON public.revolucao_solar_orders
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own revolucao solar orders"
  ON public.revolucao_solar_orders
  FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);


-- ============================================================
-- TABELA: mapa_sinastria_orders
-- ============================================================

CREATE TABLE IF NOT EXISTS public.mapa_sinastria_orders (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE, -- Nullable para permitir pedidos anônimos

  -- Dados de Contato (Pessoa A)
  full_name_a TEXT NOT NULL,
  email_a TEXT NOT NULL,
  phone_a TEXT,

  -- Dados de Nascimento (Pessoa A)
  birth_day_a TEXT NOT NULL,
  birth_month_a TEXT NOT NULL,
  birth_year_a TEXT NOT NULL,
  birth_time_a TEXT NOT NULL,
  birth_city_a TEXT NOT NULL,
  birth_state_a TEXT NOT NULL,
  birth_country_a TEXT NOT NULL DEFAULT 'Brasil',

  -- Dados de Contato (Pessoa B)
  full_name_b TEXT NOT NULL,
  email_b TEXT NOT NULL,
  phone_b TEXT,

  -- Dados de Nascimento (Pessoa B)
  birth_day_b TEXT NOT NULL,
  birth_month_b TEXT NOT NULL,
  birth_year_b TEXT NOT NULL,
  birth_time_b TEXT NOT NULL,
  birth_city_b TEXT NOT NULL,
  birth_state_b TEXT NOT NULL,
  birth_country_b TEXT NOT NULL DEFAULT 'Brasil',

  -- Configurações do Pedido
  language TEXT NOT NULL DEFAULT 'Português',

  -- Status e Datas
  status TEXT NOT NULL DEFAULT 'pending',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Habilitar RLS
ALTER TABLE public.mapa_sinastria_orders ENABLE ROW LEVEL SECURITY;

-- Políticas RLS
CREATE POLICY "Anyone can insert mapa sinastria orders"
  ON public.mapa_sinastria_orders
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Users can view their own mapa sinastria orders"
  ON public.mapa_sinastria_orders
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can update their own mapa sinastria orders"
  ON public.mapa_sinastria_orders
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own mapa sinastria orders"
  ON public.mapa_sinastria_orders
  FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);
