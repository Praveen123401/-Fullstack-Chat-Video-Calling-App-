import { useState } from "react";
import { FileText, Download, Plus, Trash2, Sparkles, Presentation, ChevronLeft, ChevronRight } from "lucide-react";

export default function PPTMaker() {
  const [topic, setTopic] = useState("");
  const [slides, setSlides] = useState([]);
  const [loading, setLoading] = useState(false);
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);

  const generateSlides = () => {
    if (!topic.trim()) return;
    
    // Create the first slide with the topic as title
    const newSlide = {
      id: Date.now(),
      title: topic,
      content: "",
      bullets: [""]
    };
    setSlides([newSlide]);
    setCurrentSlideIndex(0);
  };

  const addSlide = () => {
    const newSlide = {
      id: Date.now(),
      title: "New Slide",
      content: "Add your content here...",
      bullets: [""]
    };
    setSlides([...slides, newSlide]);
    setCurrentSlideIndex(slides.length);
  };

  const deleteSlide = (id) => {
    setSlides(slides.filter(slide => slide.id !== id));
  };

  const updateSlide = (id, field, value) => {
    setSlides(slides.map(slide => 
      slide.id === id ? { ...slide, [field]: value } : slide
    ));
  };

  const updateBullet = (slideId, bulletIndex, value) => {
    setSlides(slides.map(slide => {
      if (slide.id === slideId) {
        const newBullets = [...slide.bullets];
        newBullets[bulletIndex] = value;
        return { ...slide, bullets: newBullets };
      }
      return slide;
    }));
  };

  const nextSlide = () => {
    if (currentSlideIndex < slides.length - 1) {
      setCurrentSlideIndex(currentSlideIndex + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlideIndex > 0) {
      setCurrentSlideIndex(currentSlideIndex - 1);
    }
  };

  const downloadPPT = () => {
    // Mock download - in production, integrate with libraries like pptxgenjs
    const pptContent = slides.map((slide, idx) => 
      `\n--- SLIDE ${idx + 1} ---\nTitle: ${slide.title}\n\nContent: ${slide.content}\n\nBullet Points:\n${slide.bullets.map(b => `• ${b}`).join('\n')}\n`
    ).join('\n');

    const blob = new Blob([`PowerPoint Presentation: ${topic || 'Untitled'}\n\n${pptContent}`], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${(topic || 'presentation').replace(/\s+/g, '_')}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3 p-4 bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/20 rounded-lg">
        <Presentation className="text-purple-400" size={32} />
        <div>
          <h3 className="font-bold text-lg text-purple-100">PPT Maker</h3>
          <p className="text-sm text-slate-400">Create presentations easily</p>
        </div>
      </div>

      {/* Topic Input */}
      <div className="card bg-base-200 shadow-lg">
        <div className="card-body space-y-4">
          <h4 className="font-semibold flex items-center gap-2">
            <Sparkles size={18} className="text-amber-500" />
            Create Presentation
          </h4>
          
          <div className="form-control">
            <label className="label">
              <span className="label-text">Presentation Title</span>
            </label>
            <input
              type="text"
              placeholder="e.g., My Presentation..."
              className="input input-bordered w-full"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && generateSlides()}
            />
          </div>

          <button
            onClick={generateSlides}
            disabled={!topic.trim() || loading}
            className="btn btn-primary gap-2"
          >
            <Plus size={18} />
            {loading ? "Starting..." : "Start Presentation"}
          </button>
        </div>
      </div>

      {/* Slides View */}
      {slides.length > 0 && (
        <>
          <div className="flex justify-between items-center mb-4">
            <h4 className="font-semibold text-lg">Slide {currentSlideIndex + 1} of {slides.length}</h4>
            <button onClick={downloadPPT} className="btn btn-success btn-lg gap-2">
              <Download size={20} />
              Download PPT
            </button>
          </div>

          {/* Single Slide View */}
          <div className="card bg-base-200 shadow-2xl border-2 border-base-300">
            <div className="card-body space-y-4">
              <div className="flex justify-between items-center">
                <div className="badge badge-primary badge-lg">Slide {currentSlideIndex + 1}</div>
                <button
                  onClick={() => {
                    deleteSlide(slides[currentSlideIndex].id);
                    if (currentSlideIndex > 0) setCurrentSlideIndex(currentSlideIndex - 1);
                  }}
                  className="btn btn-ghost btn-sm btn-circle text-error"
                >
                  <Trash2 size={16} />
                </button>
              </div>

              {/* Slide Title */}
              <input
                type="text"
                className="input input-bordered w-full font-bold text-2xl"
                value={slides[currentSlideIndex].title}
                onChange={(e) => updateSlide(slides[currentSlideIndex].id, 'title', e.target.value)}
                placeholder="Slide Title"
              />

              {/* Slide Content */}
              <textarea
                className="textarea textarea-bordered w-full text-lg"
                rows={3}
                value={slides[currentSlideIndex].content}
                onChange={(e) => updateSlide(slides[currentSlideIndex].id, 'content', e.target.value)}
                placeholder="Slide content..."
              />

              {/* Bullet Points */}
              <div className="space-y-2">
                <label className="text-sm font-semibold opacity-70">Bullet Points:</label>
                {slides[currentSlideIndex].bullets.map((bullet, bulletIdx) => (
                  <div key={bulletIdx} className="flex items-center gap-2">
                    <span className="text-primary text-lg">•</span>
                    <input
                      type="text"
                      className="input input-sm input-bordered flex-1"
                      value={bullet}
                      onChange={(e) => updateBullet(slides[currentSlideIndex].id, bulletIdx, e.target.value)}
                    />
                  </div>
                ))}
              </div>

              {/* Navigation */}
              <div className="flex justify-between items-center mt-6">
                <button
                  onClick={prevSlide}
                  disabled={currentSlideIndex === 0}
                  className="btn btn-outline gap-2"
                >
                  <ChevronLeft size={18} />
                  Previous
                </button>

                <div className="flex gap-2">
                  <button onClick={addSlide} className="btn btn-outline gap-2">
                    <Plus size={16} />
                    Add Slide
                  </button>
                </div>

                <button
                  onClick={nextSlide}
                  disabled={currentSlideIndex === slides.length - 1}
                  className="btn btn-outline gap-2"
                >
                  Next
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Empty State */}
      {slides.length === 0 && !loading && (
        <div className="text-center py-12 opacity-50">
          <FileText size={48} className="mx-auto mb-4" />
          <p>Enter a title and click "Start Presentation" to begin</p>
        </div>
      )}
    </div>
  );
}
