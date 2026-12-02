
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const SUPABASE_URL = 'https://gzbexrenypexzkwgwvpd.supabase.co'

const SUPABASE_KEY = 'sb_publishable_bIjns82oi4BpZieI8KQhCg_BRY_NdIK'

export const supabase = createClient(
    SUPABASE_URL,
    SUPABASE_KEY
)
