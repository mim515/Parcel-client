import { useRef, useState } from "react";
import CoverageMap from "./CoverageMap";
import { useLoaderData } from "react-router";
import SectionHeader from "../../Components/SectionHeader";
import CtaButton from "../../Components/CtaButton";

export default function Coverage() {
  const serviceCenters = useLoaderData();
  const mapRef = useRef();        // Map reference
  const markerRefs = useRef([]);  // Markers references
  const [search, setSearch] = useState("");

  const handleSearch = () => {
    if (!search.trim()) return;

    const text = search.toLowerCase();

    // Find district by partial match
    const foundIndex = serviceCenters.findIndex(center =>
      center.district.toLowerCase().includes(text)
    );

    if (foundIndex === -1) {
      alert("District not found!");
      return;
    }

    const found = serviceCenters[foundIndex];

    // Pan map to district
    mapRef.current.setView([found.latitude, found.longitude], 10);

    // Open popup
    const marker = markerRefs.current[foundIndex];
    marker?.openPopup();
  };

  return (
    <div className="max-w-6xl text-white z-10 mx-auto flex flex-col items-center py-10 px-4">
      
      <SectionHeader title=" We are available in 64 districts" />

      {/* Search bar */} 
      <div className="flex gap-2 mb-6 w-full max-w-md">
        <input
          type="text"
          className=" rounded px-3 py-2 w-full text-primary border-2"
          placeholder="Search district..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
       
        <CtaButton text="Go" onClick={handleSearch} />
      </div>

      {/* Map */}
      <CoverageMap
        serviceCenters={serviceCenters}
        mapRef={mapRef}
        markerRefs={markerRefs}
      />
    </div>
  );
}
