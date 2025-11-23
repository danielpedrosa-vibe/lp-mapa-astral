-- Tabela para armazenar dados de pedidos de Revolução Solar
CREATE TABLE public.solar_return_orders (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  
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

-- Habilitar RLS (OBRIGATÓRIO)
ALTER TABLE public.solar_return_orders ENABLE ROW LEVEL SECURITY;

-- Políticas RLS: Usuários podem gerenciar seus próprios pedidos
CREATE POLICY "Users can view their own solar return orders" ON public.solar_return_orders 
FOR SELECT TO authenticated USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own solar return orders" ON public.solar_return_orders 
FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own solar return orders" ON public.solar_return_orders 
FOR UPDATE TO authenticated USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own solar return orders" ON public.solar_return_orders 
FOR DELETE TO authenticated USING (auth.uid() = user_id);