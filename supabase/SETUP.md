# Supabase integration status

The current application does not load or connect to Supabase. Accounts, catalog
changes, orders, and other activity are stored in the browser's local storage;
uploaded media is stored in IndexedDB. This data is available only in the same
browser profile and does not synchronize between devices.

The SQL schema and client files in this folder are retained as a starting point
for a possible future integration. They are not required to run the current
application. Do not enter real payment credentials or reuse important passwords
in the local-only account flow.
