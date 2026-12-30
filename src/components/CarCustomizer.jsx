import { useEffect, useRef, useState } from "react";
import "@google/model-viewer";
import { Layers, ArrowLeft, X } from 'lucide-react';

const toHex = (rgb) => {
    const r = Math.round(rgb[0] * 255);
    const g = Math.round(rgb[1] * 255);
    const b = Math.round(rgb[2] * 255);
    return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
};

const toRGB = (hex) => {
    const r = parseInt(hex.slice(1, 3), 16) / 255;
    const g = parseInt(hex.slice(3, 5), 16) / 255;
    const b = parseInt(hex.slice(5, 7), 16) / 255;
    return [r, g, b, 1];
};

export default function CarCustomizer({ carSrc, posterSrc, onClose }) {
    const [parts, setParts] = useState([]);
    const [interiorParts, setInteriorParts] = useState([]);
    const modelViewerRef = useRef();
    const interiorViewerRef = useRef();
    const [modalOpen, setModalOpen] = useState(false);

    const interior = "models/interior.glb";

    // exterior parts
    useEffect(() => {
        const viewer = modelViewerRef.current;
        if (!viewer) return;

        const handleLoad = () => {
            if (!viewer.model) return;
            const materials = viewer.model.materials;
            const partsData = materials.map(material => ({
                name: material.name,
                color: toHex(material.pbrMetallicRoughness.baseColorFactor),
            }));
            setParts(partsData);
        };

        viewer.addEventListener("load", handleLoad);
        if (viewer.loaded) handleLoad();
        return () => viewer.removeEventListener("load", handleLoad);
    }, [carSrc]);

    useEffect(() => {
        const viewer = interiorViewerRef.current;
        if (!viewer) return;

        const stopOrbit = (ev) => {
            if (ev.detail.source === 'user-interaction') {
                ev.stopPropagation();
                viewer.cameraOrbit = "180deg 53deg 80m";
                viewer.cameraTarget = "0m 10m 100m";
            }
        };

        viewer.addEventListener("camera-change", stopOrbit);

        return () => viewer.removeEventListener("camera-change", stopOrbit);
    }, [modalOpen]);

    // interior parts
    useEffect(() => {
        const viewer = interiorViewerRef.current;
        if (!viewer) return;

        const handleLoad = () => {
            const materials = viewer.model.materials;
            const partsData = materials.map(material => ({
                name: material.name,
                color: toHex(material.pbrMetallicRoughness.baseColorFactor),
            }));
            setInteriorParts(partsData);
        };

        viewer.addEventListener("load", handleLoad);
        return () => viewer.removeEventListener("load", handleLoad);
    }, [modalOpen]);

    const handleColorChange = (partName, newColor) => {
        const viewer = modelViewerRef.current;
        if (!viewer?.model) return;

        const material = viewer.model.materials.find(m => m.name === partName);
        if (material) {
            material.pbrMetallicRoughness.setBaseColorFactor(toRGB(newColor));
        }

        setParts(prev =>
            prev.map(part =>
                part.name === partName ? { ...part, color: newColor } : part
            )
        );
    };

    const handleInteriorColorChange = (partName, newColor) => {
        const viewer = interiorViewerRef.current;
        if (!viewer?.model) return;

        const material = viewer.model.materials.find(m => m.name === partName);
        if (material) {
            material.pbrMetallicRoughness.setBaseColorFactor(toRGB(newColor));
        }

        setInteriorParts(prev =>
            prev.map(part =>
                part.name === partName ? { ...part, color: newColor } : part
            )
        );
    };

    return (
        <div className="car-customizer-container relative z-10 min-h-[calc(100vh-6rem)] flex flex-col justify-between bg-[#020409]">
            <div className="model-viewer-container relative flex-1 flex items-center justify-center bg-[radial-gradient(circle_at_50%_45%,rgba(10,102,255,0.14),transparent_60%)]">
                <div className="absolute top-2 left-4 right-4 z-30 flex items-center justify-between max-w-7xl mx-auto">
                    <button
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-black/60 hover:bg-white/10 border border-white/25 text-white text-sm font-medium backdrop-blur-md transition cursor-pointer"
                        onClick={() => onClose(false)}
                    >
                        <ArrowLeft className="w-4 h-4" />
                        <span>Back to Models</span>
                    </button>

                    <button
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0A66FF] hover:bg-[#1a75ff] text-white text-sm font-semibold shadow-[0_0_20px_rgba(10,102,255,0.45)] transition cursor-pointer"
                        onClick={() => setModalOpen(true)}
                    >
                        <Layers className="w-4 h-4" />
                        <span>Interior View</span>
                    </button>
                </div>

                <model-viewer
                    ref={modelViewerRef}
                    src={carSrc}
                    poster={posterSrc}
                    ar
                    ar-modes="webxr scene-viewer quick-look"
                    camera-controls
                    auto-rotate
                    shadow-intensity="1"
                    environment-image="neutral"
                    style={{ width: "100%", height: "540px" }}
                />
            </div>

            <div className="controls">
                {parts.length > 0 ? (
                    <ul className="parts-list">
                        {parts.map((part) => (
                            <li key={part.name} className="min-w-[120px] px-4 py-3 bg-[#080d18] border border-white/10 hover:border-[#0A66FF]/60 flex flex-col items-center justify-center gap-2 rounded-xl shadow-lg transition-all">
                                {part.name
                                    .replace(/[_.]/g, " ")
                                    .replace(/([a-z])([A-Z])/g, "$1 $2")
                                    .replace(/([A-Z])([A-Z][a-z])/g, "$1 $2")
                                    .match(/[A-Za-z]+/g)
                                    ?.filter(word => word.length > 1)
                                    .reduce((acc, word, i) => {
                                        if (i % 2 === 0) {
                                            acc.push(word);
                                        } else {
                                            acc[acc.length - 1] += " " + word;
                                        }
                                        return acc;
                                    }, [])
                                    .map((group, index) => (index < 1 &&
                                        <p key={index} className="text-gray-200 text-xs font-semibold tracking-wider text-center">
                                            {group.toUpperCase()}
                                        </p>
                                    ))
                                }

                                <input
                                    type="color"
                                    value={part.color}
                                    className="w-9 h-7 rounded-md cursor-pointer bg-transparent border border-white/20"
                                    onChange={(e) =>
                                        handleColorChange(part.name, e.target.value)
                                    }
                                />
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p className="text-center text-gray-400 text-sm">Loading customization options...</p>
                )}
            </div>

            {modalOpen && (
                <div className="modal">
                    <div className="modal-content relative w-full h-full flex flex-col justify-between bg-[#020409] pt-24">
                        <button
                            className="absolute top-24 right-6 z-40 p-2.5 rounded-xl bg-black/70 hover:bg-white/10 border border-white/25 text-white transition cursor-pointer"
                            onClick={() => setModalOpen(false)}
                            aria-label="Close interior view"
                        >
                            <X className="w-5 h-5" />
                        </button>

                        <model-viewer
                            ref={interiorViewerRef}
                            src={interior}
                            ar
                            ar-modes="webxr scene-viewer quick-look"
                            camera-controls
                            shadow-intensity="1"
                            environment-image="neutral"
                            style={{ width: "100%", height: "540px" }}
                            camera-target="0m 10m 80m"
                            camera-orbit="180deg 53deg 80m"
                        />
                        <div className="controls">
                            {interiorParts.length > 0 ? (
                                <ul className="parts-list interior">
                                    {interiorParts.map((part) => (
                                        <li key={part.name} className="min-w-[120px] px-4 py-3 bg-[#080d18] border border-white/10 hover:border-[#0A66FF]/60 flex flex-col items-center justify-center gap-2 rounded-xl shadow-lg transition-all">
                                            <p className="text-gray-200 text-xs font-semibold tracking-wider text-center">
                                                {part.name.toUpperCase() === "P1PHONG4SG1" ? "CABIN" : part.name.toUpperCase()}
                                            </p>
                                            <input
                                                type="color"
                                                value={part.color}
                                                className="w-9 h-7 rounded-md cursor-pointer bg-transparent border border-white/20"
                                                onChange={(e) =>
                                                    handleInteriorColorChange(part.name, e.target.value)
                                                }
                                            />
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <p className="text-center text-gray-400 text-sm">Loading interior customization...</p>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
