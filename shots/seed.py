import datetime
import json
import os
import sqlite3
import subprocess
import sys

BIN = os.environ["MALAKT_BIN"]
DB = os.environ["MALAKT_MAHOZ_DB"]
TODAY = datetime.date.today()

TEXT = {
    "ja": ["吾輩は猫である", "名前はまだ無い", "どこで生れたか", "とんと見当がつかぬ", "薄暗いじめじめした所", "ニャーニャー泣いていた",
           "人間というもの", "書生という人間", "一番獰悪な種族", "煮て食うという話", "別段恐しいとも思わなかった", "掌に載せられて"],
    "en": ["r8vq2kzm tn4wd", "h7xc9p lq3m", "z2nf6wj bk8t v4", "m5dq1s xr9", "p3ky7g nw2c", "t6bz4h qv8m",
           "w9fj2r dx5k", "c4mn8t yb1q", "g7sv3d hz6p", "k2lw5x rf9n", "n8qc1v mt4j", "v3hr6b sp7w"],
}

NAMES = {
    "ja": ["薄暗い所", "書生", "人間", "笹原", "薬缶", "装飾"],
    "en": ["q7xk2mvp", "h3nw9td", "b5rz8kc", "y4pf6sj", "x9dm", "k3vt"],
}


def call(tool, **args):
    out = subprocess.run([BIN, "call", tool, json.dumps(args)], capture_output=True, text=True, check=True).stdout
    return json.loads(out)


def day(n):
    return (TODAY + datetime.timedelta(days=n)).isoformat()


def main(lang):
    t = TEXT[lang]
    w = NAMES[lang]
    top = call("create_workspace", name=w[0])["id"]
    subs = [call("create_workspace", name=n, parent_id=top)["id"] for n in w[1:3]]
    call("create_workspace", name=w[3])
    people = [call("create_person", name=n)["id"] for n in w[4:6]]
    me = [p for p in call("list_people") if p["is_self"]][0]["id"]
    rows = [
        (subs[0], 0, "needs_action", "high", -2, 0, [me], 0),
        (subs[0], 1, "in_process", "mid", -1, 0, [me, people[0]], 40),
        (subs[0], 2, "needs_action", "mid", None, 4, [people[0]], 0),
        (subs[1], 3, "needs_action", "mid", None, 5, [me, people[1]], 0),
        (top, 4, "in_process", "high", -1, 3, [me], 60),
        (top, 5, "needs_action", "low", None, 18, [people[0]], 0),
        (subs[1], 6, "needs_action", "none", None, 24, [me], 0),
    ]
    tasks = []
    for ws, i, status, priority, start, due, who, percent in rows:
        args = dict(title=t[i], workspace_id=ws, status=status, priority=priority, due=day(due), assignee_ids=who, percent=percent)
        if start is not None:
            args["start"] = day(start)
        tasks.append(call("create_task", **args)["id"])
    call("add_comment", task_id=tasks[0], body=t[7])
    done = []
    for n in range(26):
        task = call("create_task", title=t[n % len(t)], workspace_id=top, assignee_ids=[[me], [people[0]], [me]][n % 3],
                    estimate=["1h", "3h", "5h", "1日"][n % 4])["id"]
        call("update_task", id=task, status="completed")
        done.append(task)

    db = sqlite3.connect(DB)
    now = int(datetime.datetime.now().timestamp() * 1000)
    hour = 3600_000
    for n, task in enumerate(done):
        end = now - (n * 2 + n % 3) * 24 * hour - hour
        begin = end - [1, 3, 8, 26, 5, 50][n % 6] * hour
        db.execute("update tasks set created_at=?, started_at=?, assigned_at=?, completed_at=?, updated_at=? where id=?",
                   (begin, begin, begin, end, end, task))
        db.execute("update task_assignees set completed_at=? where task_id=?", (end, task))
    db.execute("update changes set actor='me'")
    db.execute("update comments set actor='me'")
    db.execute("update tasks set created_by='me', updated_by='me'")
    db.commit()


if __name__ == "__main__":
    main(sys.argv[1])
