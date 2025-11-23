-- Tabela para armazenar dados de pedidos de Mapa de Sinastria
CREATE TABLE public.synastry_orders (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  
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

-- Habilitar RLS (OBRIGATÓRIO)
ALTER TABLE public.synastry_orders ENABLE ROW LEVEL SECURITY;

-- Políticas RLS: Usuários podem gerenciar seus próprios pedidos
CREATE POLICY "Users can view their own synastry orders" ON public.synastry_orders 
FOR SELECT TO authenticated USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own synastry orders" ON public.synastry_orders 
FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own synastry orders" ON public.synastry_orders 
FOR UPDATE TO authenticated USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own synastry orders" ON public.synastry_orders 
FOR DELETE TO authenticated USING (auth.uid() = user_id);