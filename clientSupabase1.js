import { createClient } from "@supabase/supabase-js";

// Create a single supabase client for interacting with your database
const supabase = createClient(
  "https://apqwjwvgvrtnguffqhji.supabase.co",
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFwcXdqd3ZndnJ0bmd1ZmZxaGppIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzIwNjAwMTQsImV4cCI6MjA4NzYzNjAxNH0.3LPcJuqCVosq1u1wble9GFeXr7YqaPr3g00Uxjx_GWI"
);

export default supabase;
