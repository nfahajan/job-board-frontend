"use client";

import React from "react";
import { useParams } from "next/navigation";
import JobEditForm from "./components/JobEditForm";

const JobEditPage = () => {
  const params = useParams();
  const jobId = params.id as string;

  return <JobEditForm jobId={jobId} />;
};

export default JobEditPage;
