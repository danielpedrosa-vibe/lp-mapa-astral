-- Policies for mapa_astral_orders
CREATE POLICY "Users can view their own mapa astral orders" ON public.mapa_astral_orders FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "Users can insert their own mapa astral orders" ON public.mapa_astral_orders FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update their own mapa astral orders" ON public.mapa_astral_orders FOR UPDATE TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "Users can delete their own mapa astral orders" ON public.mapa_astral_orders FOR DELETE TO authenticated USING (auth.uid() = user_id);

-- Policies for mapa_sinastria_orders
CREATE POLICY "Users can view their own mapa sinastria orders" ON public.mapa_sinastria_orders FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "Users can insert their own mapa sinastria orders" ON public.mapa_sinastria_orders FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update their own mapa sinastria orders" ON public.mapa_sinastria_orders FOR UPDATE TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "Users can delete their own mapa sinastria orders" ON public.mapa_sinastria_orders FOR DELETE TO authenticated USING (auth.uid() = user_id);

-- Policies for revolucao_solar_orders
CREATE POLICY "Users can view their own revolucao solar orders" ON public.revolucao_solar_orders FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "Users can insert their own revolucao solar orders" ON public.revolucao_solar_orders FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update their own revolucao solar orders" ON public.revolucao_solar_orders FOR UPDATE TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "Users can delete their own revolucao solar orders" ON public.revolucao_solar_orders FOR DELETE TO authenticated USING (auth.uid() = user_id);