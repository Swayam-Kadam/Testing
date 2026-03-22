import CommonChart from "@/components/common/chart/CommonChart";
import { useMemo } from "react";
import dayjs from "dayjs";

const IssuesChartContainer = ({
  filteredData = [],
  handleStatusLegend,
  handleRootCauseLegend,
  handleIssueLevelLegend,
  handleIssueEscalationLegend,
  handleResponsiblePersonLegend,
  legendData,
}) => {
  // 🔹 Generate the 12-month range (3 months before current + current + 8 months after)
  const monthRange = useMemo(() => {
    const months = [];
    const currentMonth = dayjs();

    for (let i = -12; i <= 0; i++) {
      months.push(currentMonth.add(i, "month").format("YYYY-MM"));
    }
    return months;
  }, []);

  // 🔹 Generate categories (months) and dataValues (count of issues)
  const { categories, dataValues } = useMemo(() => {
    const monthMap = {};

    filteredData.forEach((item) => {
      if (item.startdate) {
        const month = item.startdate.slice(0, 7); // "YYYY-MM"
        monthMap[month] = (monthMap[month] || 0) + 1;
      }
    });

    // Fill 0 for missing months in our 12-month range
    const counts = monthRange.map((m) => monthMap[m] || 0);

    return { categories: monthRange, dataValues: counts };
  }, [filteredData, monthRange]);

  // 🔹 Dynamic line chart
  const LineChartData = useMemo(
    () => ({
      series: [
        {
          name: "Issue Count",
          data: dataValues,
        },
      ],
      options: {
        chart: {
          type: "line",
          height: 350,
          zoom: { enabled: false },
        },
        colors: ["#FF5733"],
        dataLabels: { enabled: false },
        stroke: {
          curve: "smooth",
          width: 5,
        },
        title: {
          text: "Issue by Month",
          align: "center",
        },
        grid: {
          row: {
            colors: ["#f3f3f3", "transparent"],
            opacity: 0.5,
          },
        },
        xaxis: {
          categories,
          title: { text: "Month (YYYY-MM)" },
        },
        yaxis: {
          title: { text: "Count" },
        },
        responsive: [
          {
            breakpoint: 480,
            options: {
              chart: {
                width: "100%",
              },
              legend: {
                position: "bottom",
              },
            },
          },
        ],
      },
    }),
    [dataValues, categories]
  );

  // Issue By Status
  const IssueByStatus = useMemo(() => {
    const statusMap = {};

    filteredData.forEach((item) => {
      const status = item?.statusLabel || "Unknown";
      statusMap[status] = (statusMap[status] || 0) + 1;
    });

    const labels = Object.keys(statusMap);
    const series = Object.values(statusMap);
    return {
      options: {
        chart: {
          type: "pie",
          height: 350,
          events: {
            legendClick: (chartContext, seriesIndex) => {
              const clickedLegend = labels[seriesIndex];
              if (clickedLegend) {
                handleStatusLegend(clickedLegend);
              }
            },
          },
        },
        labels,
        legend: {
          position: "bottom",
          onItemClick: {
            toggleDataSeries: true, // Enable toggling of data series
          },
          onItemHover: {
            highlightDataSeries: true, // Highlight the hovered series
          },
          formatter: (seriesName, opts) => {
            const isHighlighted = seriesName === legendData?.status;
            const count = opts.w.globals.series[opts.seriesIndex];
            return `<span style="color: ${
              isHighlighted ? "black" : "black"
            };">${seriesName} - ${count}</span>`;
          },
        },
        dataLabels: {
          enabled: true,
        },
        tooltip: {
          y: {
            formatter: (val) => `${val} issues`,
          },
        },
        responsive: [
          {
            breakpoint: 480,
            options: {
              chart: {
                width: "100%",
              },
              legend: {
                position: "bottom",
              },
            },
          },
        ],
      },
      series,
    };
  }, [filteredData]);

  // Issue By Root Cause
  const RootCause = useMemo(() => {
    const rootCauseMap = {};

    filteredData.forEach((item) => {
      const rootCause = item?.root_cause || "Unknown";
      rootCauseMap[rootCause] = (rootCauseMap[rootCause] || 0) + 1;
    });

    const labels = Object.keys(rootCauseMap);
    const series = Object.values(rootCauseMap);

    return {
      options: {
        chart: {
          type: "pie",
          height: 350,
          events: {
            legendClick: (chartContext, seriesIndex) => {
              const clickedLegend = labels[seriesIndex];
              if (clickedLegend) {
                handleRootCauseLegend(clickedLegend);
              }
            },
          },
        },
        labels,
        legend: {
          position: "bottom",
          onItemClick: {
            toggleDataSeries: true, // Enable toggling of data series
          },
          onItemHover: {
            highlightDataSeries: true, // Highlight the hovered series
          },
          formatter: (seriesName, opts) => {
            const isHighlighted = seriesName === legendData?.rootCause;
            const count = opts.w.globals.series[opts.seriesIndex];
            return `<span style="color: ${
              isHighlighted ? "black" : "black"
            };">${seriesName} - ${count}</span>`;
          },
        },
        dataLabels: {
          enabled: true,
        },
        tooltip: {
          y: {
            formatter: (val) => `${val} issues`,
          },
        },
        responsive: [
          {
            breakpoint: 480,
            options: {
              chart: {
                width: "100%",
              },
              legend: {
                position: "bottom",
              },
            },
          },
        ],
      },
      series,
    };
  }, [filteredData]);

  // Issue By Level
  const IssueByLevel = useMemo(() => {
    const issueLevelMap = {};

    filteredData.forEach((item) => {
      const issueLevel = item?.issueLevel || "Unknown";
      issueLevelMap[issueLevel] = (issueLevelMap[issueLevel] || 0) + 1;
    });

    const labels = Object.keys(issueLevelMap);
    const series = Object.values(issueLevelMap);
    return {
      options: {
        chart: {
          type: "pie",
          height: 350,
          events: {
            legendClick: (chartContext, seriesIndex) => {
              const clickedLegend = labels[seriesIndex];
              if (clickedLegend) {
                handleIssueLevelLegend(clickedLegend);
              }
            },
          },
        },
        labels,
        legend: {
          position: "bottom",
          onItemClick: {
            toggleDataSeries: true, // Enable toggling of data series
          },
          onItemHover: {
            highlightDataSeries: true, // Highlight the hovered series
          },
          formatter: (seriesName, opts) => {
            const isHighlighted = seriesName === legendData?.issueLevel;
            const count = opts.w.globals.series[opts.seriesIndex];
            return `<span style="color: ${
              isHighlighted ? "black" : "black"
            };">${seriesName} - ${count}</span>`;
          },
        },
        dataLabels: {
          enabled: true,
        },
        tooltip: {
          y: {
            formatter: (val) => `${val} issues`,
          },
        },
        responsive: [
          {
            breakpoint: 480,
            options: {
              chart: {
                width: "100%",
              },
              legend: {
                position: "bottom",
              },
            },
          },
        ],
      },
      series,
    };
  }, [filteredData]);

  //Issue By Escalation Level
  const IssueByEscalationLevel = useMemo(() => {
    const issueEscalationMap = {};

    filteredData.forEach((item) => {
      const issueEscalation = item?.escalationLevel || "Unknown";
      issueEscalationMap[issueEscalation] =
        (issueEscalationMap[issueEscalation] || 0) + 1;
    });

    const labels = Object.keys(issueEscalationMap);
    const series = Object.values(issueEscalationMap);
    return {
      options: {
        chart: {
          type: "pie",
          height: 350,
          events: {
            legendClick: (chartContext, seriesIndex) => {
              const clickedLegend = labels[seriesIndex];
              if (clickedLegend) {
                handleIssueEscalationLegend(clickedLegend);
              }
            },
          },
        },
        labels,
        legend: {
          position: "bottom",
          onItemClick: {
            toggleDataSeries: true, // Enable toggling of data series
          },
          onItemHover: {
            highlightDataSeries: true, // Highlight the hovered series
          },
          formatter: (seriesName, opts) => {
            const isHighlighted = seriesName === legendData?.issueEscalation;
            const count = opts.w.globals.series[opts.seriesIndex];
            return `<span style="color: ${
              isHighlighted ? "black" : "black"
            };">${seriesName} - ${count}</span>`;
          },
        },
        dataLabels: {
          enabled: true,
        },
        tooltip: {
          y: {
            formatter: (val) => `${val} issues`,
          },
        },
        responsive: [
          {
            breakpoint: 480,
            options: {
              chart: {
                width: "100%",
              },
              legend: {
                position: "bottom",
              },
            },
          },
        ],
      },
      series,
    };
  }, [filteredData]);

  // Issue By Responsible Person
  const ResponsiblePersonChart = useMemo(() => {
    const personMap = {};

    filteredData.forEach((item) => {
      const assignees = item?.assign_to || [];
      if (!assignees || assignees.length === 0) {
        personMap["Unknown"] = (personMap["Unknown"] || 0) + 1;
      } else {
        assignees.forEach((person) => {
          personMap[person] = (personMap[person] || 0) + 1;
        });
      }
    });

    const labels = Object.keys(personMap);
    const seriesData = Object.values(personMap);

    return {
      options: {
        chart: {
          type: "bar",
          height: 350,
          events: {
            xAxisLabelClick: function (event, chartContext, config) {
              const clickedCategory =
                config?.config?.xaxis?.categories[config.labelIndex];
              if (clickedCategory) {
                handleResponsiblePersonLegend(clickedCategory);
              }
            },
          },
        },
        xaxis: {
          categories: labels,
          title: { text: "Responsible Person" },
        },
        yaxis: {
          title: { text: "Issue Count" },
        },
        colors: ["#007BFF"],
        plotOptions: {
          bar: {
            borderRadius: 6,
            columnWidth: "50%",
            distributed: true, // gives each bar a distinct color
            horizontal: false, // 👈 vertical orientation
          },
        },
        dataLabels: { enabled: true },
        tooltip: {
          y: { formatter: (val) => `${val} issues` },
        },
        title: {
          text: "Issues by Responsible Person",
          align: "center",
        },
        legend: {
          show: false,
          onItemClick: {
            toggleDataSeries: true, // Enable toggling of data series
          },
          onItemHover: {
            highlightDataSeries: true, // Highlight the hovered series
          },
          formatter: (seriesName, opts) => {
            const count = opts.w.globals.series[opts.seriesIndex];
            const isHighlighted = seriesName === legendData?.responsiblePerson;
            return `<span style="color: ${
              isHighlighted ? "black" : "black"
            };">${seriesName} - ${count}</span>`;
          },
        },
      },
      series: [
        {
          name: "Issues",
          data: seriesData,
        },
      ],
    };
  }, [filteredData]);

  return (
    <>
      <CommonChart
        title="Issues Timeline"
        options={LineChartData.options}
        series={LineChartData.series}
      />
      <div className="issues-root-status-container">
        <CommonChart
          title="Issues by Status"
          options={IssueByStatus.options}
          series={IssueByStatus.series}
        />
        <CommonChart
          title="Top Root Causes"
          options={RootCause.options}
          series={RootCause.series}
        />
      </div>
      <div className="issues-root-status-container">
        <CommonChart
          title="Issues by Issue Level"
          options={IssueByLevel.options}
          series={IssueByLevel.series}
        />
        <CommonChart
          title="Issues by Escalation Level"
          options={IssueByEscalationLevel.options}
          series={IssueByEscalationLevel.series}
        />
      </div>
      <CommonChart
        title="Issues by Responsible Person"
        options={ResponsiblePersonChart.options}
        series={ResponsiblePersonChart.series}
      />
    </>
  );
};

export default IssuesChartContainer;
