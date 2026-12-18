"use client";

import { PTDMain } from "@pivottabledev/react/next";
import { IPTDStateInputParams } from "@pivottabledev/js";
import "@pivottabledev/js/pivottabledev.css";

export default function PivotTableDemo() {

  const state: IPTDStateInputParams = {
    id: "ptd-state",
    dataset: {
      dataSource: {
        type: "pivottabledev",
        // Step 4.a. Specify the URL of your PivotTableDev server
        url: "wss://demo.pivottable.dev",
        // Uncomment the line below to connect to your local PivotTableDev server
        // url: "ws://localhost:9501",
        // Step 4.b. Specify the name of your data source
        name: "StateNames",
      },
    },
    slice: {
      rows: [
        {
          fieldName: "Year",
        },
        {
          fieldName: "Gender",
        },
        {
          fieldName: "Name",
        },
      ],
      values: [
        {
          fieldName: "Count",
          aggregation: "sum",
        },
      ],
      columns: [
        {
          fieldName: "State",
        },
      ],
    },
  };

  return (
    <>
      <div className="text-wrap">
        <h1 className="page-title">PivotTableDev</h1>
        <p>
          The pivot table below is connected to our demo server and
          displays the 150MB dataset with 5.6M records of US kids&apos; naming trends&nbsp;(1910-2014).
        </p>
        <p>Check out how to add PivotTableDev to your project:</p>
      </div>
      <ol className="steps-list">
        <li data-index="01">
          <a
            href="https://www.pivottable.dev/doc/react/install-pivottabledev-server"
            target="blank">
            Install the PivotTableDev server
          </a>
        </li>
        <li data-index="02">
          <a
            href="https://www.pivottable.dev/doc/react/embed-pivottabledev-ui"
            target="blank">
            Embed the PivotTableDev UI
          </a>
        </li>
        <li data-index="03">
          <a
            href="https://www.pivottable.dev/doc/react/supported-data-sources"
            target="blank">
            Feed your data
          </a>
        </li>
      </ol>
      <div className="pivot-container">
        <PTDMain
          state={state}
        />
      </div>
    </>
  );
}
