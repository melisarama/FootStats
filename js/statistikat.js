




$(document).ready(function() {

//    te dhenat e sezoneve
    let seasons = {

        "2026-27": {
            matches: 28,
            wins: 18,
            goals: 51,
            points: 58,
            rank: 1,

            scorers: [
                { name: "Blerim Krasniqi", goals: 13 },
                { name: "Besnik Krasniqi", goals: 10 },
                { name: "Arb Manaj", goals: 7 },
                { name: "Kemehlo Nguena", goals: 2 }
            ],

            possession: [
                { match: "Drita - Ballkani", value: 62 },
                { match: "Drita - Prishtina", value: 55 },
                { match: "Drita - Llapi", value: 68 },
                { match: "Drita - Gjilani", value: 49 },
                { match: "Drita - Malisheva", value: 56 }
            ],

            table: [
                { team: "Drita", matches: 28, wins: 18, points: 58 },
                { team: "Ballkani", matches: 28, wins: 17, points: 55 },
                { team: "Llapi", matches: 28, wins: 15, points: 49 },
                { team: "Prishtina", matches: 28, wins: 14, points: 46 },
                { team: "Malisheva", matches: 28, wins: 12, points: 41 }
            ]
        },


        "2025-26": {
            matches: 36,
            wins: 23,
            goals: 64,
            points: 75,
            rank: 2,

            scorers: [
                { name: "Arb Manaj", goals: 16 },
                { name: "Rron Broja", goals: 12 },
                { name: "Albin Krasniqi", goals: 9 },
                { name: "Liridon Balaj", goals: 6 },
                { name: "Fidan Gashi", goals: 4 }
            ],

            possession: [
                { match: "Drita - Feronikeli", value: 58 },
                { match: "Drita - Ballkani", value: 47 },
                { match: "Drita - Dukagjini", value: 64 },
                { match: "Drita - Prishtina", value: 52 },
                { match: "Drita - Suhareka", value: 71 }
            ],

            table: [
                { team: "Ballkani", matches: 36, wins: 25, points: 79 },
                { team: "Drita", matches: 36, wins: 23, points: 75 },
                { team: "Prishtina", matches: 36, wins: 20, points: 66 },
                { team: "Llapi", matches: 36, wins: 18, points: 61 },
                { team: "Malisheva", matches: 36, wins: 16, points: 54 }
            ]
        },


        "2024-25": {
            matches: 36,
            wins: 21,
            goals: 59,
            points: 69,
            rank: 1,

            scorers: [
                { name: "Valon Berisha", goals: 14 },
                { name: "Endrit Krasniqi", goals: 11 },
                { name: "Drilon Haziri", goals: 8 },
                { name: "Ermal Krasniqi", goals: 7 },
                { name: "Arb Manaj", goals: 5 }
            ],

            possession: [
                { match: "Drita - Gjilani", value: 67 },
                { match: "Drita - Ballkani", value: 53 },
                { match: "Drita - Prishtina", value: 61 },
                { match: "Drita - Llapi", value: 46 },
                { match: "Drita - Dukagjini", value: 58 }
            ],

            table: [
                { team: "Drita", matches: 36, wins: 21, points: 69 },
                { team: "Ballkani", matches: 36, wins: 20, points: 66 },
                { team: "Prishtina", matches: 36, wins: 19, points: 63 },
                { team: "Llapi", matches: 36, wins: 17, points: 57 },
                { team: "Malisheva", matches: 36, wins: 15, points: 50 }
            ]
        }

    };


//    funksioni per ndryshhim
    function changeSeason(season) {

        let data = seasons[season];


        $(".stats-hero h1").text(
            "Statistikat " + season.replace("-", "/")
        );

        $(".stats-hero h1").next("p").text(
            "Pas " + data.matches + " ndeshjeve · Superliga e Kosovës"
        );


        $("#matches-stat").text(data.matches);

        $("#wins-stat").text(data.wins);

        $("#goals-stat").text(data.goals);

        $("#points-stat").text(data.points);




        let winPercentage = Math.round(
            (data.wins / data.matches) * 100
        );

        $("#wins-note").text(
            winPercentage + "% e ndeshjeve"
        );



        let goalsAverage = (
            data.goals / data.matches
        ).toFixed(2);

        $("#goals-note").text(
            goalsAverage + " për ndeshje"
        );



        $("#rank-note").text(
            "Vend " + data.rank + " në ligë"
        );


       

        let tableHTML = "";

        $.each(data.table, function(index, team) {

            let rowClass = "";

            if (team.team === "Drita") {
                rowClass = 'class="drita-row"';
            }

            tableHTML += `
                <tr ${rowClass}>
                    <td>${index + 1}</td>
                    <td>${team.team}</td>
                    <td>${team.matches}</td>
                    <td>${team.wins}</td>
                    <td>${team.points}</td>
                </tr>
            `;

        });

        $(".table-panel tbody").html(tableHTML);


        let scorersHTML = "";

        let maxGoals = Math.max(
            ...data.scorers.map(player => player.goals)
        );

        $.each(data.scorers, function(index, player) {

            let percentage = (
                player.goals / maxGoals
            ) * 100;

            scorersHTML += `
                <div class="top-scorer">

                    <div class="scorer-info">
                        <strong>${player.name}</strong>
                        <span>${player.goals} gola</span>
                    </div>

                    <div class="scorer-track">
                        <i style="width: ${percentage}%"></i>
                    </div>

                </div>
            `;

        });

        $(".top-scorers").html(scorersHTML);

        let possessionHTML = "";

        let totalPossession = 0;

        $.each(data.possession, function(index, match) {

            totalPossession += match.value;

            possessionHTML += `
                <div class="possession-item">

                    <div class="possession-info">
                        <strong>${match.match}</strong>
                        <span>${match.value}%</span>
                    </div>

                    <div class="possession-bar">
                        <div style="width: ${match.value}%"></div>
                    </div>

                </div>
            `;

        });


        $(".possession-list").html(possessionHTML);


     

        let average = Math.round(
            totalPossession / data.possession.length
        );

        $(".possession-average strong").text(
            average + "%"
        );

    }


    $("#season").on("change", function() {

        let selectedSeason = $(this).val();

        changeSeason(selectedSeason);

    });

    changeSeason($("#season").val());

});
