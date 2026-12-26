# Done Tickets

Issue a ticket from “Completion ticket” in the task detail, then redeem it from the command line. Use it for scripts and for reporting while the app is closed.

![](images/tickets-open-2x.webp)

![](images/tickets-dialog-2x.webp)

```sh
malakt-mahoz redeem <ticket> --message "Released"   # write a done report and mark the task done
malakt-mahoz redeem <ticket> --message-file report.md
malakt-mahoz ticket <ticket>                         # read the task without redeeming
```

| Topic | Behavior |
| --- | --- |
| Scope | A ticket issued for yourself marks the whole task done. A ticket issued for another assignee marks only that person's share done. |
| Secret | The ticket string is shown once at issue time. The database keeps only its SHA-256 hash. |
| Expiry | 400 days from issue. Redeeming twice returns the first done report. |
| Input | The environment variable `MALAKT_MAHOZ_TICKET` works in place of the argument. |
| Output | One line of JSON. Exit code 0 on success, 1 on failure, 2 on a usage error. |
| Open app | The screen updates within seconds. Reports from other people appear as notices. |
