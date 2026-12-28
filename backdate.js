const { execFileSync } = require("child_process");

// Date Range
const fromDate = "2026-01-01";
const toDate = "2026-12-28";

// पुराने वास्तविक बदलावों की जानकारी
const commits = [
    {
        date: "2026-01-05",
        message: "Updated attendance module",
        files: ["addAttendance.aspx", "addAttendance.aspx.cs"]
    },
    {
        date: "2026-01-10",
        message: "Improved salary calculation",
        files: ["finalSalaryReport.aspx.cs"]
    },
    {
        date: "2026-01-15",
        message: "Updated login functionality",
        files: ["Login.aspx.cs"]
    },
    {
        date: "2026-01-20",
        message: "Improved commission report",
        files: ["addcommission.aspx.cs"]
    }
];

let total = 0;

for (const item of commits) {

    if (item.date < fromDate || item.date > toDate) {
        continue;
    }

    const date = item.date + "T10:30:00+05:30";

    try {

        execFileSync("git", ["add", "--", ...item.files]);

        execFileSync("git", [
            "commit",
            "-m",
            item.message,
            "--",
            ...item.files
        ], {
            env: {
                ...process.env,
                GIT_AUTHOR_DATE: date,
                GIT_COMMITTER_DATE: date
            },
            stdio: "inherit"
        });

        total++;

        console.log("Success: " + item.date);

    } catch (error) {

        console.log("Skipped: " + item.date);

    }
}

console.log("Total Commits: " + total);


