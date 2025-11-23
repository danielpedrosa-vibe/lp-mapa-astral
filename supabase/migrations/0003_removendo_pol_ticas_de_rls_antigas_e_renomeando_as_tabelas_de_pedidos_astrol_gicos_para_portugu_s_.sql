-- Drop old policies before renaming tables
DROP POLICY IF EXISTS "Users can view their own birth chart orders" ON public.birth_chart_orders;
DROP POLICY IF EXISTS "Users can insert their own birth chart orders" ON public.birth_chart_orders;
DROP POLICY IF EXISTS "Users can update their own birth chart orders" ON public.birth_chart_orders;
DROP POLICY IF EXISTS "Users can delete their own birth chart orders" ON public.birth_chart_orders;

DROP POLICY IF EXISTS "Users can view their own synastry orders" ON public.synastry_orders;
DROP POLICY IF EXISTS "Users can insert their own synastry orders" ON public.synastry_orders;
DROP POLICY IF EXISTS "Users can update their own synastry orders" ON public.synastry_orders;
DROP POLICY IF EXISTS "Users can delete their own synastry orders" ON public.synastry_orders;

DROP POLICY IF EXISTS "Users can view their own solar return orders" ON public.solar_return_orders;
DROP POLICY IF EXISTS "Users can insert their own solar return orders" ON public.solar_return_orders;
DROP POLICY IF EXISTS "Users can update their own solar return orders" ON public.solar_return_orders;
DROP POLICY IF EXISTS "Users can delete their own solar return orders" ON public.solar_return_orders;

-- Rename tables to Portuguese names
ALTER TABLE public.birth_chart_orders RENAME TO mapa_astral_orders;
ALTER TABLE public.synastry_orders RENAME TO mapa_sinastria_orders;
ALTER TABLE public.solar_return_orders RENAME TO revolucao_solar_orders;