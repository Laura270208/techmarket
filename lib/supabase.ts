// lib/supabase.ts

// Esta importação é crucial. Ela "preenche" funcionalidades de URL que a biblioteca do Supabase espera
// que existam, mas que nao sao nativas do ambiente React Native.
import 'react-native-url-polyfill/auto';
import { createClient } from '@supabase/supabase-js';

// Substitua pelas credenciais do seu projeto Supabase (encontradas nas Configurações -> API).
const supabaseUrl = 'https://knactypkztfbxwbosfzt.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtuYWN0eXBrenRmYnh3Ym9zZnp0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ4Mjc4NzQsImV4cCI6MjA4MDQwMzg3NH0.zKlBxPbaENmPvCSdP4VHUJOjwxJuBI8Zv3JyURaq4EA' ;

// Aqui criamos e exportamos uma instância única (singleton) do cliente Supabase.
// Isso permite que importemos 'supabase' em qualquer parte do nosso app para interagir com o banco.
export const supabase = createClient(supabaseUrl, supabaseAnonKey);