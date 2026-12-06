import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

const supabaseUrl =
  'https://dtttfpqqvvtjgajvangy.supabase.co';

const supabaseKey =
  'sb_publishable_2ks6Ip6kVXUpl2BEFkyMZQ_EwV4YADD';

export const supabase = createClient(
  supabaseUrl,
  supabaseKey
);
