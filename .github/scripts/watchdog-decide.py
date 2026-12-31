"""Decides whether a sources-watchdog run turns red (GitHub then e-mails the owner).
check-tile.sh appends one line per source to watchdog-results.txt (pending / ok / fail / skip).
watchdog-state.json (kept between runs in the Actions cache) holds, per source, how many days
in a row it has failed. A failure counts once per calendar day (UTC), so a manual extra run
does not add a day. The run turns red only when a source reaches 3 days in a row, and again
every 7 days while it stays down. Days 1 and 2 are only warnings on the run page."""
import datetime, json, os, sys

STATE, RESULTS = 'watchdog-state.json', 'watchdog-results.txt'
today = datetime.datetime.now(datetime.timezone.utc).date().isoformat()
state = json.load(open(STATE)) if os.path.exists(STATE) else {}
last = {}
if os.path.exists(RESULTS):
    for line in open(RESULTS, encoding='utf-8'):
        parts = line.rstrip('\n').split('|', 2)
        if len(parts) >= 2: last[parts[1]] = (parts[0], parts[2] if len(parts) > 2 else '')
rows, alerts = [], []
for name, (status, problem) in sorted(last.items()):
    s = state.get(name, {'days': 0, 'last': ''})
    if status == 'ok':
        s = {'days': 0, 'last': ''}
    elif status == 'skip':
        rows.append(f'| {name} | not checked (refuses GitHub\'s servers) |'); continue
    else:
        if status == 'pending': problem = 'the check did not finish (time limit)'
        if s['last'] != today: s = {'days': s['days'] + 1, 'last': today}
        alert = s['days'] == 3 or (s['days'] > 3 and (s['days'] - 3) % 7 == 0)
        rows.append(f"| {name} | failing {s['days']} day(s) in a row: {problem} |")
        print(f"::{'error' if alert else 'warning'} title={name}::failing {s['days']} day(s) in a row: {problem}")
        if alert: alerts.append(name)
    state[name] = s
json.dump(state, open(STATE, 'w'), indent=1)
with open(os.environ.get('GITHUB_STEP_SUMMARY', os.devnull), 'a', encoding='utf-8') as f:
    f.write('| Source | Problem |\n|---|---|\n' + '\n'.join(rows) + '\n' if rows else 'All sources answered.\n')
print(f'{len(last)} sources, {len(rows)} with a problem, {len(alerts)} at the e-mail threshold')
sys.exit(1 if alerts else 0)
