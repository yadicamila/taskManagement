import {createClient} from '@supabase/supabase-js'


const REACT_APP_SUPABASE_URL='https://fielckijdmkymqneywug.supabase.co'
const REACT_APP_SUPABASE_KEY= 'sb_publishable_dUu4F2cT7vVTLRl9Slm4lA_56jlXVCb'

export const supabase= createClient(REACT_APP_SUPABASE_URL,REACT_APP_SUPABASE_KEY)
