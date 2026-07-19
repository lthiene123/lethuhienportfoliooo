import React, { useState, useEffect } from 'react';
import { 
  ChevronRight, 
  ChevronLeft, 
  ArrowLeft, 
  Edit2, 
  Check, 
  FileText, 
  Folder, 
  GraduationCap, 
  Layers, 
  Users, 
  Compass, 
  ShieldAlert,
  ExternalLink
} from 'lucide-react';
import anhImg from '@/assets/anh.jpg';

interface Content {
  heroTitle: string;
  heroDesc: string;
  aboutTitle: string;
  aboutIntro: string;
  aboutGoals: string;
  aboutBody: string;
  contactTitle: string;
  contactDesc: string;
}

interface ViewState {
  type: string;
  data: any;
}

interface EditableProps {
  value: string;
  onChange: (val: string) => void;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span' | 'div';
  className?: string;
  isEditMode: boolean;
}

const Editable = ({ value, onChange, as: Tag = 'span', className = "", isEditMode }: EditableProps) => {
  if (!isEditMode) {
    return <Tag className={className}>{value}</Tag>;
  }
  return (
    <div className="w-full relative group">
      <textarea
        className={`${className} bg-white/10 w-full outline-none border border-white/20 rounded-lg p-3 focus:border-white/40 focus:ring-1 focus:ring-white/20 transition-all text-white`}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={value.length > 150 ? 5 : 2}
      />
      <span className="absolute right-3 bottom-3 text-[10px] text-white/40 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">Đang Chỉnh Sửa</span>
    </div>
  );
};

interface TiltFrameProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  onClick?: () => void;
  key?: React.Key;
}

const TiltFrame = ({ children, className = "", id, onClick }: TiltFrameProps) => {
  const [tiltStyle, setTiltStyle] = useState<React.CSSProperties>({
    transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1) translateY(0px)',
    transition: 'all 0.5s cubic-bezier(0.25, 1, 0.5, 1)',
    willChange: 'transform, box-shadow',
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const deltaX = (x - centerX) / centerX;
    const deltaY = (y - centerY) / centerY;
    
    const maxRotateX = 8;
    const maxRotateY = 8;
    
    const rotateY = deltaX * maxRotateY;
    const rotateX = -deltaY * maxRotateX;
    
    // Smooth 3D lift/pop-up in the direction of the cursor positioning
    const translateY = -10 - (deltaY * 3);
    const translateX = deltaX * 3;
    
    setTiltStyle({
      transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translate3d(${translateX}px, ${translateY}px, 15px) scale(1.025)`,
      transition: 'transform 0.1s cubic-bezier(0.25, 1, 0.5, 1), box-shadow 0.2s ease',
      boxShadow: `0 20px 45px rgba(14, 165, 233, 0.15), ${translateX * -2}px ${translateY * -2}px 35px rgba(0, 0, 0, 0.3)`,
    });
  };

  const handleMouseLeave = () => {
    setTiltStyle({
      transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) translate3d(0px, 0px, 0px) scale(1)',
      transition: 'all 0.5s cubic-bezier(0.25, 1, 0.5, 1)',
      boxShadow: 'none',
    });
  };

  return (
    <div
      id={id}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={tiltStyle}
      className={`${className} cursor-pointer`}
    >
      {children}
    </div>
  );
};

export default function App() {
  const [view, setView] = useState<ViewState>({ type: 'HOME', data: null });
  const [isEditMode, setIsEditMode] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  const [content, setContent] = useState<Content>({
    heroTitle: "Portfolio",
    heroDesc: "Chào mừng bạn đến với danh mục học tập của mình. Mình là sinh viên ngành Kinh Tế Phát Triển tại Trường Đại học Kinh tế - ĐHQGHN, kiến tạo tư duy hệ thống và ứng dụng công nghệ số một cách sáng tạo, có đạo đức và trách nhiệm.",
    aboutTitle: "About Me",
    aboutIntro: "Mình là sinh viên ngành Kinh Tế Phát Triển, quan tâm đến các vấn đề về quyền riêng tư, bảo mật dữ liệu cá nhân và chuẩn mực liêm chính học thuật trong bối cảnh số hóa nền kinh tế. Điểm mình luôn ưu tiên khi thực hiện bất kỳ bài tập hay đề tài nghiên cứu nào là: đọc hiểu sâu sắc yêu cầu, lập luận chặt chẽ dựa trên số liệu/căn cứ thực tế, và trình bày cấu trúc mạch lạc. Và Portfolio này vì vậy giống như một bản đồ nhỏ, ghi lại những điểm kỹ năng mình đã đi qua trong học phần.",
    aboutGoals: "Mục tiêu của mình là học theo hướng chắc chẵn, rõ ràng và có căn cứ. Với mỗi bài thực hành, mình không chỉ muốn hoàn thành yêu cầu mà còn muốn hiểu kỹ mình đã dùng công cụ nào, nguồn nào đáng tin và vì sao cách trình bày đó phù hợp với nội dung bài. ",
    aboutBody: "Mình xây dựng portfolio này để lưu trữ lại hành trình học tập trong môi trường số; từ kỹ năng thao tác dữ liệu, phối hợp nhóm, đến việc ứng dụng AI một cách có trách nhiệm. Tất cả nội dung đều được trình bày theo hướng rõ ràng - có minh chứng - dễ tra cứu.",
    contactTitle: "Kết Luận & Cảm Nhận",
    contactDesc: "Khép lại hành trình kiến tạo tư duy số, mở ra không gian phát triển mới dựa trên sự liêm chính và đổi mới không ngừng."
  });

  const navItems = ['HOME', 'ABOUT ME', 'PROJECTS', 'CONCLUSION'];

  const navigate = (type: string, data: any = null) => setView({ type, data });

  const goToNext = () => {
    const currentIndex = navItems.indexOf(view.type);
    if (currentIndex < navItems.length - 1) {
      navigate(navItems[currentIndex + 1]);
    }
  };

  const goToPrev = () => {
    const currentIndex = navItems.indexOf(view.type);
    if (currentIndex > 0) {
      navigate(navItems[currentIndex - 1]);
    }
  };

  const renderContent = () => {
    switch (view.type) {
      case 'HOME': 
        return (
          <HeroView 
            navigate={navigate} 
            content={content} 
            setContent={setContent} 
            isEditMode={isEditMode} 
          />
        );
      case 'PROJECTS': 
        return <StudioView navigate={navigate} />;
      case 'ProjectDetail': 
        return <ProjectDetailView project={view.data} navigate={navigate} />;
      case 'ABOUT ME': 
        return (
          <AboutView 
            content={content} 
            setContent={setContent} 
            isEditMode={isEditMode} 
          />
        );
      case 'CONCLUSION': 
        return (
          <ContactView 
            content={content} 
            setContent={setContent} 
            isEditMode={isEditMode} 
          />
        );
      default: 
        return (
          <HeroView 
            navigate={navigate} 
            content={content} 
            setContent={setContent} 
            isEditMode={isEditMode} 
          />
        );
    }
  };

  return (
    <div className="relative w-full min-h-screen bg-[hsl(201,100%,7%)] text-white font-sans overflow-x-hidden selection:bg-white/20">
      {/* Background Ambient Video with low-opacity gradient overlay */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <video 
          autoPlay 
          loop 
          muted 
          playsInline 
          className="w-full h-full object-cover opacity-25 scale-105"
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260314_131748_f2ca2a28-fed7-44c8-b9a9-bd9acdd5ec31.mp4"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[hsl(201,100%,7%)]/80 via-transparent to-[hsl(201,100%,7%)]" />
      </div>



      {/* Persistent Navigation Header */}
      <div className="fixed top-4 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none">
        <nav 
          id="main-navigation" 
          className={`pointer-events-auto flex items-center gap-3 sm:gap-6 px-4 sm:px-6 py-2.5 sm:py-3 rounded-full border transition-all duration-300 ${
            scrolled 
              ? 'bg-[hsl(201,100%,7%)]/80 backdrop-blur-md shadow-[0_8px_32px_0_rgba(14,165,233,0.15)] border-sky-500/30' 
              : 'bg-white/[0.03] backdrop-blur-sm border-white/10'
          } hover:bg-white/[0.05] hover:border-sky-500/40 hover:-translate-y-0.5 hover:shadow-[0_12px_40px_rgba(14,165,233,0.25)]`}
        >
          <button 
            id="logo-button"
            onClick={() => navigate('HOME')} 
            className="flex items-center gap-2 group cursor-pointer mr-1 sm:mr-2 border-r border-white/10 pr-3 sm:pr-4"
          >
            <div className="w-7 h-7 sm:w-8 sm:h-8 bg-white/10 rounded-lg flex items-center justify-center p-1.5 border border-white/20 group-hover:bg-white/20 transition-all shadow-inner">
              <svg viewBox="0 0 100 120" className="w-full h-full fill-white group-hover:scale-105 transition-transform">
                <path d="M50 5 L95 25 L95 70 C95 100 50 115 50 115 C50 115 5 100 5 70 L5 25 Z" />
              </svg>
            </div>
          </button>

          <div className="flex gap-1.5 sm:gap-4 md:gap-6 text-[10px] sm:text-xs md:text-sm font-medium">
            {navItems.map((item) => (
              <button 
                key={item} 
                id={`nav-item-${item.replace(/\s+/g, '-').toLowerCase()}`}
                onClick={() => navigate(item)} 
                className={`relative py-1 px-2.5 sm:px-3 rounded-full cursor-pointer transition-all duration-300 ${
                  view.type === item 
                    ? 'text-sky-300 font-semibold bg-white/5 border border-white/10' 
                    : 'text-white/60 hover:text-white hover:bg-white/[0.02]'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </nav>
      </div>

      {/* Main Content Area */}
      <main id="main-content" className="relative z-10 w-full px-6 pt-24 pb-8 md:pt-28 md:pb-16">
        {renderContent()}

        {/* Global Nav Controllers for sequential navigation */}
        {navItems.includes(view.type) && (
          <div id="navigation-arrows" className="flex justify-center gap-4 mt-16 md:mt-24 animate-fade-rise" style={{ animationDelay: '0.4s' }}>
            <button 
              id="prev-view-button"
              onClick={goToPrev} 
              disabled={view.type === navItems[0]} 
              className="liquid-glass rounded-full p-4 hover:bg-white/10 transition-colors disabled:opacity-20 disabled:cursor-not-allowed group border border-white/10 cursor-pointer"
              title="Trang trước"
            >
              <ChevronLeft size={20} className="group-hover:-translate-x-0.5 transition-transform" />
            </button>
            <div className="flex items-center text-xs tracking-wider text-white/40 uppercase px-4 font-mono">
              {navItems.indexOf(view.type) + 1} / {navItems.length}
            </div>
            <button 
              id="next-view-button"
              onClick={goToNext} 
              disabled={view.type === navItems[navItems.length - 1]} 
              className="liquid-glass rounded-full p-4 hover:bg-white/10 transition-colors disabled:opacity-20 disabled:cursor-not-allowed group border border-white/10 cursor-pointer"
              title="Trang tiếp theo"
            >
              <ChevronRight size={20} className="group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>
        )}
      </main>
    </div>
  );
}

/* ==========================================================================
   Home / Hero View
   ========================================================================== */
interface HeroViewProps {
  navigate: (type: string, data?: any) => void;
  content: Content;
  setContent: React.Dispatch<React.SetStateAction<Content>>;
  isEditMode: boolean;
}

const HeroView = ({ navigate, content, setContent, isEditMode }: HeroViewProps) => (
  <div id="hero-view" className="flex flex-col items-center justify-center text-center max-w-4xl mx-auto py-12 animate-fade-rise">
    <div className="inline-flex items-center gap-2 px-3 py-1 bg-sky-500/10 border border-sky-400/30 rounded-full text-xs text-sky-300 font-mono mb-8 tracking-wide">
      <GraduationCap size={14} />
      <span>STUDENT PORTFOLIO 2026</span>
    </div>

    <Editable 
      as="h1" 
      className="font-display text-5xl sm:text-7xl md:text-8xl leading-tight tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-white/60 drop-shadow-sm font-medium"
      value={content.heroTitle}
      onChange={(v) => setContent(prev => ({...prev, heroTitle: v}))}
      isEditMode={isEditMode}
    />

    <div className="mt-8 max-w-2xl">
      <Editable 
        as="p"
        className="text-white/70 text-base sm:text-lg leading-relaxed font-light"
        value={content.heroDesc}
        onChange={(v) => setContent(prev => ({...prev, heroDesc: v}))}
        isEditMode={isEditMode}
      />
    </div>

    <div className="flex flex-col sm:flex-row gap-4 mt-12">
      <button 
        id="hero-about-btn"
        onClick={() => navigate('ABOUT ME')} 
        className="liquid-glass rounded-full px-10 py-4 text-sm font-medium hover:scale-105 active:scale-95 transition-all border border-white/20 hover:bg-white/5 cursor-pointer"
      >
        Về Bản Thân
      </button>
      <button 
        id="hero-projects-btn"
        onClick={() => navigate('PROJECTS')} 
        className="bg-white text-slate-950 font-semibold rounded-full px-10 py-4 text-sm hover:scale-105 active:scale-95 transition-all shadow-lg hover:shadow-white/20 cursor-pointer flex items-center justify-center gap-2"
      >
        <span>Khám Phá Dự Án</span>
        <ChevronRight size={16} />
      </button>
    </div>
  </div>
);

/* ==========================================================================
   Projects / Grid View
   ========================================================================== */
interface Project {
  id: number;
  title: string;
  desc: string;
  chapter: string;
  icon: any;
}

const StudioView = ({ navigate }: { navigate: (type: string, data?: any) => void }) => {
  const projects: Project[] = [
    { 
      id: 1, 
      title: 'Bài tập 1 - Chương 1: Máy tính và các thiết bị ngoại vi', 
      desc: 'Kỹ năng quản trị và tổ chức hệ thống tệp tin trên Windows: Thao tác tệp, quản lý thư mục phân cấp khoa học và bảo vệ dữ liệu tối ưu.',
      chapter: 'Chương 1',
      icon: Folder
    },
    { 
      id: 2, 
      title: 'Bài tập 2 - Chương 2: Khai thác dữ liệu và thông tin', 
      desc: 'Khảo sát và đánh giá độ tin cậy của 10 nguồn tài liệu học thuật về Kinh tế xanh tại Việt Nam, nâng cao năng lực trích dẫn chuẩn mực.',
      chapter: 'Chương 2',
      icon: FileText
    },
    { 
      id: 3, 
      title: 'Bài tập 2 - Chương 3: Tổng quan về trí tuệ nhân tạo', 
      desc: 'Thử nghiệm thiết kế câu lệnh (Prompt engineering) 3 cấp độ với Gemini AI nhằm tóm tắt, giải thích khái niệm và tạo học liệu.',
      chapter: 'Chương 3',
      icon: Compass
    },
    { 
      id: 4, 
      title: 'Bài tập 3 - Chương 4: Giao tiếp và hợp tác trong môi trường số', 
      desc: 'Nhật ký thực hành điều phối dự án và phối hợp nhóm trực tuyến hiệu quả qua hệ sinh thái ClickUp, Google Workspace và Zalo.',
      chapter: 'Chương 4',
      icon: Users
    },
    { 
      id: 5, 
      title: 'Bài tập 2 - Chương 5: Sáng tạo nội dung số', 
      desc: 'Dự án truyền thông văn hóa "Phở - Linh hồn ẩm thực Việt" tích hợp AI tạo sinh đa phương tiện (Gemini, DALL-E 3, Canva).',
      chapter: 'Chương 5',
      icon: Layers
    },
    { 
      id: 6, 
      title: 'Bài tập 4 - Chương 6: An toàn và liêm chính học thuật trong môi trường số', 
      desc: 'Nghiên cứu chính sách quản lý AI của UEB-VNU và chuẩn mực sử dụng AI có trách nhiệm, liêm chính học thuật kỷ nguyên số 2026.',
      chapter: 'Chương 6',
      icon: ShieldAlert
    }
  ];

  return (
    <div id="projects-studio-view" className="max-w-6xl mx-auto animate-fade-rise">
      <div className="text-center md:text-left mb-12">
        <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-white font-medium tracking-tight mb-4">Danh Mục Học Tập</h2>
        <p className="text-white/60 text-sm sm:text-base max-w-2xl font-light">Tập hợp các sản phẩm thực hành thực tế, minh chứng cho sự chuyển đổi tư duy và năng lực thích ứng trong không gian học thuật số.</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((p) => {
          const IconComponent = p.icon;
          return (
            <TiltFrame 
              key={p.id} 
              id={`project-card-${p.id}`}
              onClick={() => navigate('ProjectDetail', p)} 
              className="liquid-glass p-6 md:p-8 rounded-2xl group flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-sky-400 group-hover:text-white group-hover:bg-sky-500/20 transition-all mb-6">
                  <IconComponent size={20} />
                </div>
                <span className="text-[10px] tracking-widest text-sky-400 font-mono uppercase mb-2 block">{p.chapter}</span>
                <h3 className="text-lg font-medium text-white group-hover:text-sky-300 transition-colors line-clamp-2 mb-3">{p.title}</h3>
                <p className="text-white/60 text-xs md:text-sm line-clamp-3 font-light leading-relaxed">{p.desc}</p>
              </div>
              <div className="mt-6 flex items-center gap-1.5 text-xs text-sky-300 group-hover:text-white font-medium transition-colors pt-4 border-t border-white/5">
                <span>Chi tiết dự án</span>
                <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </TiltFrame>
          );
        })}
      </div>
    </div>
  );
};

/* ==========================================================================
   Project Detail View
   ========================================================================== */
interface ProjectDetailViewProps {
  project: Project;
  navigate: (type: string, data?: any) => void;
}

const ProjectDetailView = ({ project, navigate }: ProjectDetailViewProps) => {
  const isFirstProject = project.id === 1;
  const isSecondProject = project.id === 2;
  const isThirdProject = project.id === 3;
  const isFourthProject = project.id === 4;
  const isFifthProject = project.id === 5;
  const isSixthProject = project.id === 6;

  return (
    <div id="project-detail-view" className="max-w-4xl mx-auto animate-fade-rise">
      <button 
        id="back-to-projects-btn"
        onClick={() => navigate('PROJECTS')} 
        className="flex items-center gap-2 text-white/50 mb-8 hover:text-white transition-colors text-sm font-medium cursor-pointer"
      >
        <ArrowLeft size={16} /> Quay lại danh mục dự án
      </button>

      <span className="text-xs sm:text-sm text-sky-400 font-mono tracking-widest uppercase mb-2 block">{project.chapter}</span>
      <h2 className="font-display text-3xl sm:text-5xl md:text-6xl text-white font-medium tracking-tight mb-8 leading-tight">{project.title}</h2>
      
      {isFirstProject && (
        <div className="space-y-8">
          <TiltFrame className="liquid-glass p-6 md:p-8 rounded-2xl border border-white/10">
            <h3 className="text-lg md:text-xl font-medium text-white mb-3 flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-sky-400 rounded-full" />
              Nét chính của bài
            </h3>
            <p className="text-white/70 text-sm md:text-base leading-relaxed font-light">
              Thực hành các kỹ năng cốt lõi về quản trị dữ liệu cục bộ trên hệ điều hành Windows bao gồm: Tạo lập, đổi tên, sao chép, di chuyển, xóa tệp/thư mục và tổ chức cây thư mục phân cấp khoa học giúp việc truy xuất thông tin đạt hiệu quả tối ưu.
            </p>
          </TiltFrame>

          <div className="grid md:grid-cols-2 gap-6">
            <TiltFrame className="liquid-glass p-6 rounded-2xl border border-white/10">
              <h3 className="text-base md:text-lg font-medium text-white mb-3">Điểm cần nhấn mạnh</h3>
              <ul className="text-white/60 text-xs md:text-sm space-y-2 list-disc pl-4 font-light leading-relaxed">
                <li>Tính chính xác tuyệt đối trong việc thiết lập sơ đồ cây thư mục.</li>
                <li>Hiểu rõ sự khác biệt giữa xóa tạm thời (vào Recycle Bin) và xóa vĩnh viễn dữ liệu trên hệ thống.</li>
              </ul>
            </TiltFrame>
            <TiltFrame className="liquid-glass p-6 rounded-2xl border border-white/10">
              <h3 className="text-base md:text-lg font-medium text-white mb-3">Mục tiêu bài tập</h3>
              <ul className="text-white/60 text-xs md:text-sm space-y-2 list-disc pl-4 font-light leading-relaxed">
                <li>Làm chủ công cụ quản lý File Explorer chuyên nghiệp.</li>
                <li>Xây dựng thói quen lưu trữ dữ liệu ngăn nắp, có cấu trúc.</li>
                <li>Thao tác sao lưu dự phòng (backup) dữ liệu an toàn.</li>
              </ul>
            </TiltFrame>
          </div>

          <TiltFrame className="liquid-glass p-6 md:p-8 rounded-2xl border border-white/10">
            <h3 className="text-base md:text-lg font-medium text-white mb-4">Tóm tắt quy trình thực hiện</h3>
            <div className="text-white/70 text-xs md:text-sm space-y-3 font-light leading-relaxed">
              <p>1. <strong>Tạo thư mục chính:</strong> Truy cập phân vùng ổ đĩa thích hợp và tạo thư mục định dạng chuẩn học tập <em>ThucHanh_LeThuHien</em>.</p>
              <p>2. <strong>Khởi tạo tệp tin:</strong> Tạo mới một file text trống đặt tên <em>GhiChu.txt</em> trong thư mục gốc.</p>
              <p>3. <strong>Chuẩn hóa tên gọi:</strong> Tiến hành đổi tên file thành <em>GhiChuQuanTrong.txt</em> để tăng tính nhận diện.</p>
              <p>4. <strong>Xây dựng cấu trúc phân cấp:</strong> Tạo một thư mục con tên <em>TaiLieu</em> bên trong thư mục gốc.</p>
              <p>5. <strong>Thao tác di chuyển & sao chép:</strong> Thực hành sao chép file <em>GhiChuQuanTrong.txt</em> vào thư mục <em>TaiLieu</em> mới tạo.</p>
              <p>6. <strong>Dọn dẹp & Tối ưu:</strong> Thử nghiệm xóa tệp tin, đưa vào thùng rác hệ thống (Recycle Bin), sau đó phục hồi nguyên trạng bằng lệnh <em>Restore</em>.</p>
            </div>

            <div className="mt-6 w-full h-[400px] overflow-y-auto rounded-xl border border-white/10 bg-black/20 shadow-inner">
              <iframe
                src="https://docs.google.com/document/d/1dcbAJxpSF8HLSFFnYXNKyPkZTnaHdbli/preview"
                title="Tài liệu Bài tập 1"
                className="w-full h-full border-0 rounded-xl"
                allow="autoplay"
              />
            </div>
          </TiltFrame>

          <TiltFrame className="liquid-glass p-6 md:p-8 rounded-2xl border border-white/10 bg-white/[0.01]">
            <h3 className="text-base md:text-lg font-medium text-white mb-3">Cách áp dụng & Bài học rút ra</h3>
            <p className="text-white/60 text-xs md:text-sm leading-relaxed italic font-light">
              "Việc thiết lập một cấu trúc lưu trữ phân cấp rõ ràng giống như phân loại sách trong thư viện. Một thói quen lưu trữ khoa học ngay từ ban đầu giúp loại bỏ lãng phí thời gian tìm kiếm, tối ưu hóa không gian lưu trữ và đảm bảo tính liên tục của các dự án công việc sau này."
            </p>
          </TiltFrame>
          
          <div className="pt-4 flex justify-center">
            <a
              id="google-drive-link-1"
              href="https://drive.google.com/drive/folders/1RS479Vpm3KiLnKNU5oB6BA5lpp6Pmo4c"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/10 hover:bg-white/20 border border-white/20 text-white rounded-full px-8 py-4 text-sm font-semibold hover:scale-105 active:scale-95 transition-all flex items-center gap-2 cursor-pointer shadow-lg"
            >
              <span>Xem thêm tài liệu</span>
              <ExternalLink size={14} />
            </a>
          </div>
        </div>
      )}

      {isSecondProject && (
        <div className="space-y-8">
          <TiltFrame className="liquid-glass p-6 md:p-8 rounded-2xl border border-white/10">
            <h3 className="text-lg md:text-xl font-medium text-white mb-3 flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-sky-400 rounded-full" />
              Nét chính của bài
            </h3>
            <p className="text-white/70 text-sm md:text-base leading-relaxed font-light">
              Thực hành khảo sát sâu sắc, chọn lọc, phân tích và đánh giá độ tin cậy của 10 nguồn tài liệu nghiên cứu học thuật uy tín trong nước và quốc tế xoay quanh chủ đề: <strong>"Phát triển kinh tế xanh và tăng trưởng bền vững tại Việt Nam"</strong>.
            </p>
          </TiltFrame>

          <div className="grid md:grid-cols-2 gap-6">
            <TiltFrame className="liquid-glass p-6 rounded-2xl border border-white/10">
              <h3 className="text-base md:text-lg font-medium text-white mb-3">Điểm cần nhấn mạnh</h3>
              <ul className="text-white/60 text-xs md:text-sm space-y-2 list-disc pl-4 font-light leading-relaxed">
                <li>Phân biệt ưu - nhược điểm đặc thù của 4 loại hình tài liệu chính: Bài báo khoa học, Văn bản pháp lý, Sách chuyên khảo và Báo cáo phát triển chuyên ngành.</li>
                <li>Ứng dụng mô hình đối chiếu chéo thông tin để kiểm định độ xác thực và tính cập nhật của số liệu thống kê.</li>
              </ul>
            </TiltFrame>
            <TiltFrame className="liquid-glass p-6 rounded-2xl border border-white/10">
              <h3 className="text-base md:text-lg font-medium text-white mb-3">Mục tiêu bài tập</h3>
              <ul className="text-white/60 text-xs md:text-sm space-y-2 list-disc pl-4 font-light leading-relaxed">
                <li>Làm chủ kỹ thuật tìm kiếm tài liệu nâng cao (Sử dụng toán tử Boolean, tìm kiếm theo trường dữ liệu khoa học).</li>
                <li>Nâng cao tư duy học thuật và chuẩn mực trích dẫn tài liệu chuẩn quốc tế (APA 7th, Harvard).</li>
              </ul>
            </TiltFrame>
          </div>

          <TiltFrame className="liquid-glass p-6 md:p-8 rounded-2xl border border-white/10">
            <h3 className="text-base md:text-lg font-medium text-white mb-4">Tóm tắt quy trình thực hiện</h3>
            <div className="text-white/70 text-xs md:text-sm space-y-3 font-light leading-relaxed">
              <p>1. <strong>Xác lập từ khóa cốt lõi:</strong> Thiết lập chuỗi tìm kiếm cụ thể: <em>"Green economy" AND "Sustainable growth" AND "Vietnam"</em>.</p>
              <p>2. <strong>Truy xuất cơ sở dữ liệu:</strong> Sử dụng các nền tảng tin cậy lớn như Google Scholar, ResearchGate, Thư viện Quốc gia và Cổng thông tin Chính phủ.</p>
              <p>3. <strong>Lọc và Phân loại:</strong> Sắp xếp 10 nguồn tài liệu phù hợp nhất vào biểu mẫu tổng hợp.</p>
              <p>4. <strong>Đánh giá độ tin cậy:</strong> Chấm điểm chất lượng thông tin theo tiêu chí: Tác giả (Credentials), Cơ quan xuất bản, Phương pháp nghiên cứu thực chứng và Thời gian xuất bản.</p>
              <p>5. <strong>Tổng hợp báo cáo:</strong> Rút ra nhận định khách quan về thực trạng kinh tế tuần hoàn tại Việt Nam dựa trên tài liệu tổng hợp.</p>
            </div>

            <div className="mt-6 w-full h-[400px] overflow-y-auto rounded-xl border border-white/10 bg-black/20 shadow-inner">
              <iframe
                src="https://docs.google.com/document/d/1W5UsZxzgIt6Pa4bY2Zi_RJJDjjGrkbef/preview"
                title="Tài liệu Bài tập 2"
                className="w-full h-full border-0 rounded-xl"
                allow="autoplay"
              />
            </div>
          </TiltFrame>

          <TiltFrame className="liquid-glass p-6 md:p-8 rounded-2xl border border-white/10 bg-white/[0.01]">
            <h3 className="text-base md:text-lg font-medium text-white mb-3">Cách áp dụng & Bài học rút ra</h3>
            <div className="text-white/60 text-xs md:text-sm space-y-3 font-light leading-relaxed">
              <p><strong>Áp dụng thực tiễn:</strong> Xây dựng nền tảng lý luận vững chắc cho các bài tiểu luận kinh tế vĩ mô, nghiên cứu thị trường và khóa luận tốt nghiệp sau này.</p>
              <p className="italic">
                "Một nghiên cứu khoa học có giá trị không thể được xây dựng từ những thông tin hời hợt, thiếu căn cứ trên mạng xã hội. Việc trích dẫn đúng nguồn, hiểu sâu phương pháp phân tích định lượng của tác giả là ranh giới phân biệt giữa một bài viết chuyên nghiệp và một tiểu luận phong trào."
              </p>
            </div>
          </TiltFrame>

          <div className="pt-4 flex justify-center">
            <a
              id="google-drive-link-2"
              href="https://drive.google.com/drive/folders/1AQj9GVqX1Atv-0hlrQsvxHXTz_17KzEp"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/10 hover:bg-white/20 border border-white/20 text-white rounded-full px-8 py-4 text-sm font-semibold hover:scale-105 active:scale-95 transition-all flex items-center gap-2 cursor-pointer shadow-lg"
            >
              <span>Xem thêm tài liệu</span>
              <ExternalLink size={14} />
            </a>
          </div>
        </div>
      )}

      {isThirdProject && (
        <div className="space-y-8">
          <TiltFrame className="liquid-glass p-6 md:p-8 rounded-2xl border border-white/10">
            <h3 className="text-lg md:text-xl font-medium text-white mb-3 flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-sky-400 rounded-full" />
              Nét chính của bài
            </h3>
            <p className="text-white/70 text-sm md:text-base leading-relaxed font-light">
              Thực hành thiết kế và kiểm chứng thực nghiệm 3 cấp độ câu lệnh (Prompt engineering): <strong>Cơ bản - Cải tiến - Nâng cao</strong> trên mô hình trí tuệ nhân tạo (Gemini) qua 3 tác vụ học tập điển hình: Tóm tắt văn bản, Giải thích khái niệm chuyên sâu và Thiết kế bộ câu hỏi trắc nghiệm kiểm tra.
            </p>
          </TiltFrame>

          <div className="grid md:grid-cols-2 gap-6">
            <TiltFrame className="liquid-glass p-6 rounded-2xl border border-white/10">
              <h3 className="text-base md:text-lg font-medium text-white mb-3">Điểm cần nhấn mạnh</h3>
              <ul className="text-white/60 text-xs md:text-sm space-y-2 list-disc pl-4 font-light leading-relaxed">
                <li>Hiểu rõ hiện tượng "Hộp đen" (Black Box Problem) và rủi ro "Ảo giác AI" (Hallucination) trong hệ thống mô hình ngôn ngữ lớn.</li>
                <li>Công thức prompt chuẩn: Vai trò (Role) + Bối cảnh (Context) + Nhiệm vụ (Task) + Định dạng đầu ra (Output format) + Giới hạn (Constraints).</li>
              </ul>
            </TiltFrame>
            <TiltFrame className="liquid-glass p-6 rounded-2xl border border-white/10">
              <h3 className="text-base md:text-lg font-medium text-white mb-3">Mục tiêu bài tập</h3>
              <ul className="text-white/60 text-xs md:text-sm space-y-2 list-disc pl-4 font-light leading-relaxed">
                <li>Chuyển dịch vai trò của học viên từ người sử dụng thụ động sang kỹ sư thiết kế câu lệnh chủ động, có định hướng.</li>
                <li>Nắm vững phương pháp tinh chỉnh đầu ra của AI sao cho sát thực tế học tập.</li>
              </ul>
            </TiltFrame>
          </div>

          <TiltFrame className="liquid-glass p-6 md:p-8 rounded-2xl border border-white/10">
            <h3 className="text-base md:text-lg font-medium text-white mb-4">Kết quả kiểm nghiệm qua 3 Tác Vụ</h3>
            <div className="text-white/70 text-xs md:text-sm space-y-6 font-light leading-relaxed">
              <div>
                <p className="font-semibold text-white mb-2">Tác vụ 1: Tóm tắt bài báo (Câu chuyện cô bé H'Mông ở Tà Xùa học tiếng Anh)</p>
                <p className="pl-4 border-l border-white/10 text-white/60">
                  Prompt cơ bản chỉ tóm tắt chung chung hời hợt. Prompt nâng cao (yêu cầu đóng vai biên tập viên, chia bố cục rõ ràng, giới hạn dưới 150 từ, sử dụng ngôn từ kích thích tò mò) đã tạo ra một bản tóm tắt hấp dẫn, đúng định dạng báo chí.
                </p>
              </div>
              <div>
                <p className="font-semibold text-white mb-2">Tác vụ 2: Giải thích khái niệm kỹ thuật ("Black Box Problem" trong AI)</p>
                <p className="pl-4 border-l border-white/10 text-white/60">
                  Prompt cải tiến đã sử dụng phép so sánh trực quan khái niệm này với thuật toán hiển thị feed của TikTok/Facebook. Prompt nâng cao định dạng giải thích của một giáo viên tin học cấp 3, chia rõ quy trình: Nhận dữ liệu {'>'} Tính toán ẩn {'>'} Đưa kết quả, giúp người không chuyên cũng dễ dàng thấu cảm.
                </p>
              </div>
              <div>
                <p className="font-semibold text-white mb-2">Tác vụ 3: Thiết kế bộ câu hỏi ôn tập (Chương trình Trí tuệ Nhân tạo)</p>
                <p className="pl-4 border-l border-white/10 text-white/60">
                  Nâng cấp từ một câu hỏi tự luận đơn thuần lên bộ 15 câu trắc nghiệm được phân cấp độ nhận biết rõ ràng: Dễ (5 câu), Trung bình (5 câu), Khó (5 câu), đi kèm bảng đáp án và giải thích tường tận nguyên nhân đúng sai của từng phương án.
                </p>
              </div>
            </div>

            <div className="mt-6 w-full h-[400px] overflow-y-auto rounded-xl border border-white/10 bg-black/20 shadow-inner">
              <iframe
                src="https://docs.google.com/document/d/1nY49sPeQ_x4GYOf64jwwTojppA8mt2EG/preview"
                title="Tài liệu Bài tập 2 - Chương 3"
                className="w-full h-full border-0 rounded-xl"
                allow="autoplay"
              />
            </div>
          </TiltFrame>

          <TiltFrame className="liquid-glass p-6 md:p-8 rounded-2xl border border-white/10 bg-white/[0.01]">
            <h3 className="text-base md:text-lg font-medium text-white mb-3">Ứng dụng & Bài học rút ra</h3>
            <div className="text-white/60 text-xs md:text-sm space-y-3 font-light leading-relaxed">
              <p><strong>Ứng dụng:</strong> Biến mô hình AI thành gia sư cá nhân đồng hành mọi lúc mọi nơi, phản biện khóa luận hoặc chuẩn bị học liệu cá nhân hóa.</p>
              <p className="italic">
                "AI không thông minh hơn chúng ta, nó phản chiếu năng lực và sự rõ ràng trong tư duy của người đặt câu hỏi. Một câu lệnh sơ sài sẽ nhận lại câu trả lời vô thưởng vô phạt. Làm chủ prompt chính là làm chủ tư duy giải quyết vấn đề."
              </p>
            </div>
          </TiltFrame>

          <div className="pt-4 flex justify-center">
            <a
              id="google-drive-link-3"
              href="https://drive.google.com/drive/folders/1WbLU4qiQum20IOLj56yfT21P29pnDWbh"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/10 hover:bg-white/20 border border-white/20 text-white rounded-full px-8 py-4 text-sm font-semibold hover:scale-105 active:scale-95 transition-all flex items-center gap-2 cursor-pointer shadow-lg"
            >
              <span>Xem thêm tài liệu</span>
              <ExternalLink size={14} />
            </a>
          </div>
        </div>
      )}

      {isFourthProject && (
        <div className="space-y-8">
          <TiltFrame className="liquid-glass p-6 md:p-8 rounded-2xl border border-white/10">
            <h3 className="text-lg md:text-xl font-medium text-white mb-3 flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-sky-400 rounded-full" />
              Nét chính của bài
            </h3>
            <p className="text-white/70 text-sm md:text-base leading-relaxed font-light">
              Mô tả chi tiết và rút ra kinh nghiệm thực tế về quy trình thiết lập kế hoạch, phân vai, lưu trữ dữ liệu, giao tiếp nội bộ và giải quyết xung đột khi phối hợp làm việc nhóm trực tuyến thông qua hệ sinh thái công cụ quản lý số.
            </p>
          </TiltFrame>

          <div className="grid md:grid-cols-2 gap-6">
            <TiltFrame className="liquid-glass p-6 rounded-2xl border border-white/10">
              <h3 className="text-base md:text-lg font-medium text-white mb-3">Điểm cần nhấn mạnh</h3>
              <ul className="text-white/60 text-xs md:text-sm space-y-2 list-disc pl-4 font-light leading-relaxed">
                <li>Ứng dụng mô hình Kanban trong ClickUp để định hình trực quan hóa tiến trình công việc của toàn đội nhóm.</li>
                <li>Phân cấp lưu trữ thư mục Google Drive rõ ràng để tránh thất lạc các tài nguyên quan trọng của dự án.</li>
              </ul>
            </TiltFrame>
            <TiltFrame className="liquid-glass p-6 rounded-2xl border border-white/10">
              <h3 className="text-base md:text-lg font-medium text-white mb-3">Mục tiêu bài tập</h3>
              <ul className="text-white/60 text-xs md:text-sm space-y-2 list-disc pl-4 font-light leading-relaxed">
                <li>Rèn luyện tác phong làm việc nhóm chuyên nghiệp, đúng tiến độ.</li>
                <li>Nâng cao năng lực thấu hiểu và quản trị xung đột giao tiếp trong không gian số từ xa.</li>
              </ul>
            </TiltFrame>
          </div>

          <TiltFrame className="liquid-glass p-6 md:p-8 rounded-2xl border border-white/10">
            <h3 className="text-lg md:text-xl font-medium text-white mb-4 flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-sky-400 rounded-full" />
              Các thách thức giao tiếp số & Giải pháp khắc phục
            </h3>
            <div className="text-white/70 text-sm md:text-base space-y-4 font-light leading-relaxed">
              <div className="p-4 md:p-5 bg-white/[0.02] hover:bg-white/[0.04] rounded-xl border border-white/5 hover:border-white/10 transition-all duration-300">
                <span className="text-sky-300 font-semibold text-sm md:text-base tracking-wide block mb-2">THÁCH THỨC 1: Quên cập nhật trạng thái hoặc lệch deadline</span>
                <p className="text-white/60 text-xs md:text-sm"><strong>Giải pháp:</strong> Thiết lập quy chế đồng bộ hóa dữ liệu ClickUp định kỳ cuối ngày và đặt cảnh báo nhắc nhở tự động qua bot thông báo.</p>
              </div>
              <div className="p-4 md:p-5 bg-white/[0.02] hover:bg-white/[0.04] rounded-xl border border-white/5 hover:border-white/10 transition-all duration-300">
                <span className="text-sky-300 font-semibold text-sm md:text-base tracking-wide block mb-2">THÁCH THỨC 2: Xung đột đè dữ liệu hoặc sửa đè lên file của nhau</span>
                <p className="text-white/60 text-xs md:text-sm"><strong>Giải pháp:</strong> Quy định sử dụng chế độ "Suggesting" (Đề xuất) trên Google Docs và phân quyền chỉnh sửa cho từng thành viên.</p>
              </div>
            </div>

            <div className="mt-6 w-full h-[400px] overflow-y-auto rounded-xl border border-white/10 bg-black/20 shadow-inner">
              <iframe
                src="https://docs.google.com/document/d/1jTSv-djrQNlZyQ9klkiqWnfH4x8eCfQ-/preview"
                title="Tài liệu Bài tập 3 - Chương 4"
                className="w-full h-full border-0 rounded-xl"
                allow="autoplay"
              />
            </div>
          </TiltFrame>

          <TiltFrame className="liquid-glass p-6 md:p-8 rounded-2xl border border-white/10 bg-white/[0.01]">
            <h3 className="text-base md:text-lg font-medium text-white mb-3">Cách áp dụng & Bài học rút ra</h3>
            <div className="text-white/60 text-xs md:text-sm space-y-3 font-light leading-relaxed">
              <p><strong>Công cụ sử dụng:</strong> ClickUp, Google Docs, Drive, Zalo.</p>
              <p className="italic">
                "Công cụ số chỉ thực sự phát huy tác dụng khi con người có kỷ luật và sự cam kết. Giao tiếp từ xa đòi hỏi tính minh bạch cao, sự tôn trọng không gian làm việc của đồng đội và sự chủ động lên tiếng khi gặp khó khăn để tránh gây nghẽn tiến độ hệ thống."
              </p>
            </div>
          </TiltFrame>

          <div className="pt-4 flex justify-center">
            <a
              id="google-drive-link-4"
              href="https://drive.google.com/drive/folders/1L7HeYwLrSE8RD1fBoFZ27RJNlGHWTiUh?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/10 hover:bg-white/20 border border-white/20 text-white rounded-full px-8 py-4 text-sm font-semibold hover:scale-105 active:scale-95 transition-all flex items-center gap-2 cursor-pointer shadow-lg"
            >
              <span>Xem thêm tài liệu</span>
              <ExternalLink size={14} />
            </a>
          </div>
        </div>
      )}

      {isFifthProject && (
        <div className="space-y-8">
          <TiltFrame className="liquid-glass p-6 md:p-8 rounded-2xl border border-white/10">
            <h3 className="text-lg md:text-xl font-medium text-white mb-3 flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-sky-400 rounded-full" />
              Nét chính của bài
            </h3>
            <p className="text-white/70 text-sm md:text-base leading-relaxed font-light">
              Thực hành tích hợp toàn diện các mô hình AI tạo sinh đa phương tiện (văn bản, hình ảnh, thiết kế mỹ thuật) để thiết kế một sản phẩm truyền thông văn hóa số mang tên: <strong>"Phở - Linh hồn của ẩm thực Việt"</strong>.
            </p>
          </TiltFrame>

          <div className="grid md:grid-cols-2 gap-6">
            <TiltFrame className="liquid-glass p-6 rounded-2xl border border-white/10">
              <h3 className="text-base md:text-lg font-medium text-white mb-3">Điểm cần nhấn mạnh</h3>
              <ul className="text-white/60 text-xs md:text-sm space-y-2 list-disc pl-4 font-light leading-relaxed">
                <li>Sự chuyển đổi mô hình sáng tạo nội dung: Từ "Tạo dựng tuyến tính" sang quy trình "Tương tác lặp cùng AI".</li>
                <li>Vai trò quyết định của con người: Người giám sát, biên tập văn hóa và hiệu đính lỗi sai lệch.</li>
              </ul>
            </TiltFrame>
            <TiltFrame className="liquid-glass p-6 rounded-2xl border border-white/10">
              <h3 className="text-base md:text-lg font-medium text-white mb-3">Mục tiêu bài tập</h3>
              <ul className="text-white/60 text-xs md:text-sm space-y-2 list-disc pl-4 font-light leading-relaxed">
                <li>Khai thác và liên kết đa công cụ AI để giảm thiểu thời gian sản xuất nội dung thô lên tới 70%.</li>
                <li>Phát triển tư duy thẩm mỹ và tinh thần gìn giữ văn hóa gốc khi ứng dụng công nghệ hiện đại.</li>
              </ul>
            </TiltFrame>
          </div>

          <TiltFrame className="liquid-glass p-6 md:p-8 rounded-2xl border border-white/10">
            <h3 className="text-base md:text-lg font-medium text-white mb-4">Các bước tạo tác phẩm với AI</h3>
            <div className="text-white/70 text-xs md:text-sm space-y-4 font-light leading-relaxed">
              <p>• <strong>Bước 1: Sáng tác nội dung (Google Gemini):</strong> Lên dàn ý so sánh hương vị nước dùng Phở Hà Nội (thanh trong, thơm hồi quế) với Phở Sài Gòn (ngọt xương, đậm đà kèm rau thơm). Chỉnh sửa giọng văn mộc mạc, đậm chất văn học dựa trên tùy bút Nguyễn Tuân.</p>
              <p>• <strong>Bước 2: Sáng tạo tranh vẽ (DALL-E 3):</strong> Vẽ bức tranh bát phở bò bốc khói nghi ngút trong lòng phố cổ Hà Nội rực rỡ sắc đèn dầu về đêm. Điều chỉnh prompt chi tiết để tránh lỗi vẽ "chanh tây xẻ vàng" thay vì "chanh ta mọng nước".</p>
              <p>• <strong>Bước 3: Thiết kế dàn trang (Canva):</strong> Lựa chọn layout tạp chí cổ điển ấm cúng. Thiết kế các biểu tượng vector nhỏ và xuất bản tệp tin infographic hoàn hảo.</p>
            </div>

            <div className="mt-6 w-full h-[400px] overflow-y-auto rounded-xl border border-white/10 bg-black/20 shadow-inner">
              <iframe
                src="https://docs.google.com/document/d/10BVRwqAk2NDD_pJmeEUFb7WnLBukGBQx/preview"
                title="Tài liệu Bài tập 2 - Chương 5"
                className="w-full h-full border-0 rounded-xl"
                allow="autoplay"
              />
            </div>
          </TiltFrame>

          <TiltFrame className="liquid-glass p-6 md:p-8 rounded-2xl border border-white/10 bg-white/[0.01]">
            <h3 className="text-base md:text-lg font-medium text-white mb-3">Cách áp dụng & Bài học rút ra</h3>
            <div className="text-white/60 text-xs md:text-sm space-y-3 font-light leading-relaxed">
              <p><strong>Công cụ:</strong> Google Gemini, DALL-E 3, Canva AI.</p>
              <p className="italic">
                "AI có thể vẽ ra một bát phở đẹp lộng lẫy trong vài giây, nhưng nó không thể nếm thử nước dùng hay thấu hiểu ký ức tuổi thơ bên gánh phở đêm của người Việt. Sự nhạy cảm văn hóa và trái tim của người làm nội dung mới là thứ thổi hồn vào tác phẩm."
              </p>
            </div>
          </TiltFrame>

          <div className="pt-4 flex justify-center">
            <a
              id="google-drive-link-5"
              href="https://drive.google.com/drive/folders/1-GGiFjSUo1cJMX0spPOvB9_ZSR6JxcRV"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/10 hover:bg-white/20 border border-white/20 text-white rounded-full px-8 py-4 text-sm font-semibold hover:scale-105 active:scale-95 transition-all flex items-center gap-2 cursor-pointer shadow-lg"
            >
              <span>Xem thêm tài liệu</span>
              <ExternalLink size={14} />
            </a>
          </div>
        </div>
      )}

      {isSixthProject && (
        <div className="space-y-8">
          <TiltFrame className="liquid-glass p-6 md:p-8 rounded-2xl border border-white/10">
            <h3 className="text-lg md:text-xl font-medium text-white mb-3 flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-sky-400 rounded-full" />
              Nét chính của bài
            </h3>
            <p className="text-white/70 text-sm md:text-base leading-relaxed font-light">
              Nghiên cứu chính sách kiểm soát và ứng dụng công nghệ AI tại Trường Đại học Kinh tế - ĐHQGHN (UEB-VNU); thực hành quy trình chuẩn bị thuyết trình khoa học chuẩn mực và xây dựng cam kết cá nhân về liêm chính học thuật trong bối cảnh số hóa giáo dục 2026.
            </p>
          </TiltFrame>

          <div className="grid md:grid-cols-2 gap-6">
            <TiltFrame className="liquid-glass p-6 rounded-2xl border border-white/10">
              <h3 className="text-base md:text-lg font-medium text-white mb-3">Điểm cần nhấn mạnh</h3>
              <ul className="text-white/60 text-xs md:text-sm space-y-2 list-disc pl-4 font-light leading-relaxed">
                <li>Vạch rõ ranh giới giữa việc sử dụng AI làm trợ lý phân tích dữ liệu so với hành vi gian lận "đạo văn thuật toán" (ghostwriting).</li>
                <li>Nguyên tắc cốt lõi: Khai báo minh bạch tỉ lệ đóng góp của AI trong tất cả các bài làm khoa học.</li>
              </ul>
            </TiltFrame>
            <TiltFrame className="liquid-glass p-6 rounded-2xl border border-white/10">
              <h3 className="text-base md:text-lg font-medium text-white mb-3">Mục tiêu bài tập</h3>
              <ul className="text-white/60 text-xs md:text-sm space-y-2 list-disc pl-4 font-light leading-relaxed">
                <li>Ý thức rõ ràng về trách nhiệm pháp lý, bản quyền tác giả và liêm chính dữ liệu trong môi trường đại học.</li>
                <li>Rèn luyện tư duy phản biện cao độ để nhận định và kiểm tra chéo các nguồn số liệu thống kê vĩ mô.</li>
              </ul>
            </TiltFrame>
          </div>

          <TiltFrame className="liquid-glass p-6 md:p-8 rounded-2xl border border-white/10">
            <h3 className="text-base md:text-lg font-medium text-white mb-4">Tóm tắt quy trình thực hiện</h3>
            <div className="text-white/70 text-xs md:text-sm space-y-4 font-light leading-relaxed">
              <p>• <strong>Bước 1: Phân định chính sách trường học:</strong> So sánh chính sách AI của UEB-VNU với VinUni và RMIT Việt Nam nhằm nhận thấy điểm tương đồng về tinh thần khuyến khích đổi mới gắn liền với trách nhiệm cá nhân.</p>
              <p>• <strong>Bước 2: Xây dựng khung thuyết trình:</strong> Lên dự thảo chủ đề: <em>"Chiến lược chuyển đổi xanh và áp dụng mô hình kinh tế tuần hoàn tại doanh nghiệp SME thành phố Hà Nội"</em>.</p>
              <p>• <strong>Bước 3: Hiệu đính số liệu (Fact-checking):</strong> Thực hiện kiểm chứng chéo số liệu Chỉ số xanh cấp tỉnh (PGI) từ nguồn báo cáo chính thức của VCCI năm 2025. Thay thế các lý thuyết vĩ mô chung chung bằng phân tích trường hợp cụ thể của doanh nghiệp địa phương.</p>
              <p>• <strong>Bước 4: Thiết lập bảng khai báo minh bạch:</strong> Thêm phần chú thích rõ ràng ở cuối bài: "Ý tưởng cấu trúc và dàn ý được đề xuất và tối ưu hóa cùng Google Gemini. Số liệu thực tế và phân tích kinh tế do tác giả tự tay thực hiện."</p>
            </div>

            <div className="mt-6 w-full h-[400px] overflow-y-auto rounded-xl border border-white/10 bg-black/20 shadow-inner">
              <iframe
                src="https://docs.google.com/document/d/1l2RQCQ_P8_ut646gSZhavwYsHw4d-ZWe/preview"
                title="Tài liệu Bài tập 4 - Chương 6"
                className="w-full h-full border-0 rounded-xl"
                allow="autoplay"
              />
            </div>
          </TiltFrame>

          <TiltFrame className="liquid-glass p-6 md:p-8 rounded-2xl border border-white/10 bg-white/[0.01]">
            <h3 className="text-base md:text-lg font-medium text-white mb-3">Cách áp dụng & Bài học rút ra</h3>
            <div className="text-white/60 text-xs md:text-sm space-y-3 font-light leading-relaxed">
              <p><strong>Công cụ nghiên cứu:</strong> Google Gemini, ChatGPT, Gamma App (Thiết kế slide nháp).</p>
              <p className="italic">
                "AI có thể giúp chúng ta rút ngắn thời gian làm slide nháp, nhưng tư duy logic, sự phản biện số liệu thực tế và danh dự của người nghiên cứu khoa học là những giá trị tuyệt đối không thể chuyển giao cho thuật toán."
              </p>
            </div>
          </TiltFrame>
          <div className="pt-4 flex justify-center">
            <a
              id="google-drive-link-6"
              href="https://drive.google.com/drive/folders/1tcpa2eAZh-7TfWuEKxHUKFFvKwYEvHpU"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/10 hover:bg-white/20 border border-white/20 text-white rounded-full px-8 py-4 text-sm font-semibold hover:scale-105 active:scale-95 transition-all flex items-center gap-2 cursor-pointer shadow-lg"
            >
              <span>Xem thêm tài liệu</span>
              <ExternalLink size={14} />
            </a>
          </div>
        </div>
      )}
    </div>
  );
};

/* ==========================================================================
   About Me View
   ========================================================================== */
interface AboutViewProps {
  content: Content;
  setContent: React.Dispatch<React.SetStateAction<Content>>;
  isEditMode: boolean;
}

const AboutView = ({ content, setContent, isEditMode }: AboutViewProps) => (
  <div id="about-me-view" className="max-w-4xl mx-auto animate-fade-rise">
    {/* Elegant Avatar and Student Information Card */}
    <TiltFrame className="liquid-glass p-5 sm:p-6 md:p-10 rounded-3xl mb-8 flex flex-row gap-4 sm:gap-8 items-start border border-white/10 bg-white/[0.01]">
      <div className="w-24 h-24 sm:w-32 sm:h-32 md:w-48 md:h-48 rounded-xl sm:rounded-2xl overflow-hidden flex-shrink-0 bg-white/10 border-2 border-white/20 shadow-2xl relative group">
        <img 
          src={anhImg} 
          alt="Lê Thu Hiền" 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
      </div>
      <div className="flex flex-col text-left gap-2 sm:gap-3 w-full">
        <h2 style={{ fontFamily: 'Times New Roman' }} className="text-xl sm:text-3xl md:text-5xl font-bold text-white tracking-tight">Lê Thu Hiền</h2>
        <div className="text-white/60 text-[11px] sm:text-xs md:text-sm space-y-1 sm:space-y-1.5 font-light leading-relaxed">
          <p>Mã sinh viên: <strong className="text-white font-medium">25050569</strong></p>
          <p>Chuyên ngành: <strong className="text-white font-medium">Kinh Tế Phát Triển</strong></p>
          <p className="hidden sm:block">Trường Đại học Kinh tế - Đại học Quốc gia Hà Nội (UEB-VNU)</p>
          <p className="sm:hidden">UEB - ĐHQGHN</p>
          <p className="pt-1 md:pt-2">
            Sở thích: <strong className="text-white font-medium">Đọc sách nghiên cứu, xem phim tài liệu, nghe nhạc nhẹ và đi bộ thư giãn.</strong>
          </p>
        </div>
        <div className="flex flex-wrap justify-start gap-1.5 sm:gap-2 mt-2 sm:mt-4">
          <span className="px-2.5 py-1 sm:px-3.5 sm:py-1.5 bg-white/5 border border-white/10 rounded-full text-[9px] sm:text-[11px] font-medium text-sky-300">Nghiên Cứu Kinh Tế</span>
          <span className="px-2.5 py-1 sm:px-3.5 sm:py-1.5 bg-white/5 border border-white/10 rounded-full text-[9px] sm:text-[11px] font-medium text-sky-300">Tư Duy Phản Biện</span>
          <span className="px-2.5 py-1 sm:px-3.5 sm:py-1.5 bg-white/5 border border-white/10 rounded-full text-[9px] sm:text-[11px] font-medium text-sky-300">Hợp Tác Đội Nhóm</span>
          <span className="px-2.5 py-1 sm:px-3.5 sm:py-1.5 bg-white/5 border border-white/10 rounded-full text-[9px] sm:text-[11px] font-medium text-sky-300">Sáng Tạo Nội Dung</span>
        </div>
      </div>
    </TiltFrame>

    {/* Narrative Introduction block */}
    <TiltFrame className="liquid-glass p-8 md:p-10 rounded-3xl mb-8 border border-white/10">
      <h3 className="text-lg md:text-xl font-medium mb-4 text-sky-300 font-mono uppercase tracking-wider">Giới thiệu bản thân</h3>
      <Editable 
        as="p" 
        className="text-white/80 text-sm md:text-base leading-relaxed font-light"
        value={content.aboutIntro}
        onChange={(v) => setContent(prev => ({...prev, aboutIntro: v}))}
        isEditMode={isEditMode}
      />
    </TiltFrame>

    {/* Goals & Academic direction */}
    <div className="grid md:grid-cols-2 gap-8">
      <TiltFrame className="liquid-glass p-8 rounded-3xl border border-white/10">
        <h3 className="text-base md:text-lg font-medium mb-4 text-sky-300 font-mono uppercase tracking-wider">Mục tiêu học tập</h3>
        <Editable 
          as="p" 
          className="text-white/70 text-xs md:text-sm leading-relaxed font-light"
          value={content.aboutGoals}
          onChange={(v) => setContent(prev => ({...prev, aboutGoals: v}))}
          isEditMode={isEditMode}
        />
      </TiltFrame>

      <TiltFrame className="liquid-glass p-8 rounded-3xl border border-white/10">
        <h3 className="text-base md:text-lg font-medium mb-4 text-sky-300 font-mono uppercase tracking-wider">Định hướng phát triển</h3>
        <p className="text-white/70 text-xs md:text-sm leading-relaxed font-light">
          Trong tương lai gần, mình định vị bản thân sẽ tiếp tục rèn luyện kỹ năng phân tích và tổng hợp số liệu kinh tế vĩ mô, nâng cao năng lực điều phối các dự án số trực tuyến từ xa và tối ưu hóa việc sử dụng AI một cách có đạo đức. Việc kết hợp chặt chẽ giữa kiến thức Kinh tế phát triển vững chãi với năng lực số nhạy bén sẽ là đòn bẩy vững chắc giúp mình tự tin thích ứng với kỷ nguyên kinh tế tri thức hiện đại.
        </p>
      </TiltFrame>
    </div>
  </div>
);

/* ==========================================================================
   Conclusion & Reflection View
   ========================================================================== */
interface ContactViewProps {
  content: Content;
  setContent: React.Dispatch<React.SetStateAction<Content>>;
  isEditMode: boolean;
}

const ContactView = ({ content, setContent, isEditMode }: ContactViewProps) => (
  <div id="conclusion-view" className="max-w-4xl mx-auto animate-fade-rise">
    <div className="text-center mb-12">
      <Editable 
        as="h2" 
        className="font-display text-4xl sm:text-5xl md:text-6xl text-white font-medium tracking-tight mb-4"
        value={content.contactTitle}
        onChange={(v) => setContent(prev => ({...prev, contactTitle: v}))}
        isEditMode={isEditMode}
      />
      <div className="max-w-xl mx-auto">
        <Editable 
          as="p"
          className="text-white/60 text-sm md:text-base font-light"
          value={content.contactDesc}
          onChange={(v) => setContent(prev => ({...prev, contactDesc: v}))}
          isEditMode={isEditMode}
        />
      </div>
    </div>

    <TiltFrame className="liquid-glass p-6 md:p-10 rounded-3xl space-y-10 border border-white/10">
      <section className="space-y-3">
        <h3 className="text-lg md:text-xl font-medium text-white flex items-center gap-2">
          <span className="w-1.5 h-1.5 bg-sky-400 rounded-full" />
          Trải nghiệm và Cảm nhận cá nhân
        </h3>
        <p className="text-white/75 text-xs md:text-sm leading-relaxed font-light">
          Việc thực hiện xây dựng tập hồ sơ năng lực này không chỉ đơn giản là tập hợp các bài tập môn học thô sơ, mà thực sự là một hành trình rèn luyện tính kiên nhẫn và tư duy cấu trúc hóa thông tin. Qua từng dự án, mình dần thấu suốt rằng công nghệ không hề khô khan; nó đóng vai trò là một người cộng sự trung thành giúp phóng đại năng lực sáng tạo của con người lên gấp nhiều lần nếu chúng ta sử dụng nó một cách thông thái và kỷ luật.
        </p>
      </section>

      <section className="space-y-4">
        <h3 className="text-lg md:text-xl font-medium text-white flex items-center gap-2">
          <span className="w-1.5 h-1.5 bg-sky-400 rounded-full" />
          Kiến thức và Kỹ năng cốt lõi đã tích lũy
        </h3>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-4 bg-white/[0.02] border border-white/5 rounded-xl text-xs md:text-sm font-light space-y-1">
            <span className="text-sky-300 font-semibold">1. Tư duy dữ liệu hệ thống:</span>
            <p className="text-white/60">Biết cách tổ chức, hệ thống hóa và phân loại tệp tin khoa học từ dữ liệu thô sang các báo cáo nghiên cứu có chiều sâu.</p>
          </div>
          <div className="p-4 bg-white/[0.02] border border-white/5 rounded-xl text-xs md:text-sm font-light space-y-1">
            <span className="text-sky-300 font-semibold">2. Trình bày khoa học chuẩn mực:</span>
            <p className="text-white/60">Tạo lập tư duy bố cục thông tin rõ ràng, mạch lạc, trực quan hóa số liệu phục vụ cho công tác đối chiếu lập luận chuyên nghiệp.</p>
          </div>
          <div className="p-4 bg-white/[0.02] border border-white/5 rounded-xl text-xs md:text-sm font-light space-y-1">
            <span className="text-sky-300 font-semibold">3. Vận hành công cụ số tối ưu:</span>
            <p className="text-white/60">Ứng dụng hiệu quả nền tảng quản trị ClickUp, Google Workspace và Zalo để đồng bộ hóa và quản lý luồng công việc nhóm trơn tru.</p>
          </div>
          <div className="p-4 bg-white/[0.02] border border-white/5 rounded-xl text-xs md:text-sm font-light space-y-1">
            <span className="text-sky-300 font-semibold">4. Đạo đức số và Liêm chính:</span>
            <p className="text-white/60">Hiểu sâu sắc giá trị của quyền sở hữu trí tuệ, có ý thức khai báo minh bạch vai trò hỗ trợ của AI trong quá trình tự học và nghiên cứu.</p>
          </div>
        </div>
      </section>

      <section className="space-y-3">
        <h3 className="text-lg md:text-xl font-medium text-white flex items-center gap-2">
          <span className="w-1.5 h-1.5 bg-sky-400 rounded-full" />
          Khó khăn & Thử thách đã vượt qua
        </h3>
        <ul className="text-white/70 text-xs md:text-sm space-y-2 pl-4 list-disc font-light leading-relaxed">
          <li><strong>Quá tải thông tin:</strong> Đối mặt với lượng tài liệu kinh tế khổng lồ dễ gây nhiễu loạn nếu không có bộ lọc tiêu chí rành mạch.</li>
          <li><strong>Rủi ro "ảo giác AI":</strong> Cần dành thêm thời gian kiểm chứng chéo số liệu thực tế để loại bỏ các phân tích sai lệch từ mô hình ngôn ngữ.</li>
          <li><strong>Đứt gãy liên lạc nhóm:</strong> Nguy cơ chậm tiến độ do sự chậm trễ phản hồi trong môi trường trực tuyến đã được khắc phục bằng cách chuẩn hóa nội quy giao tiếp.</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h3 className="text-lg md:text-xl font-medium text-white flex items-center gap-2">
          <span className="w-1.5 h-1.5 bg-sky-400 rounded-full" />
          Bài học kinh nghiệm đắt giá
        </h3>
        <p className="text-white/75 text-xs md:text-sm leading-relaxed font-light italic bg-white/[0.01] p-4 rounded-xl border border-white/5">
          "Trí tuệ nhân tạo hay bất kỳ công cụ số tối tân nào đều chỉ đóng vai trò là một đòn bẩy. Sự nhạy bén trong lập luận, chiều sâu trong phản biện của tư duy con người và danh dự tự trọng của người học mới là thước đo cuối cùng định hình nên giá trị đích thực của một tác phẩm học thuật."
        </p>
      </section>
    </TiltFrame>
  </div>
);
