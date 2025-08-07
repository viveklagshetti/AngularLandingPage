import { Component, OnInit, OnDestroy, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { interval, Subscription } from 'rxjs';

// Define interfaces for type safety
interface Feature {
  icon: string;
  title: string;
  description: string;
}

interface CurriculumModule {
  week: string;
  title: string;
  topics: string[];
  icon: string;
  borderColor: string;
  gradientFrom: string;
  gradientTo: string;
  badgeGradient: string;
  iconColor: string;
}

interface Testimonial {
  name: string;
  role: string;
  image: string;
  rating: number;
  text: string;
}

interface Stat {
  number: string;
  label: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
})
export class App implements OnInit, OnDestroy {
  title = 'Ethical Hacking Course';
  imagesPath =
    'https://i.postimg.cc/rF67jXNG/Pratibha-Skill-Center-removebg.png'; // Path to your logo image

  // State management
  isMenuOpen = false;
  scrolled = false;
  currentTestimonial = 0;

  private testimonialSubscription?: Subscription;

  // Data arrays
  features: Feature[] = [
    {
      icon: '🔒',
      title: 'Penetration Testing',
      description:
        'Learn advanced penetration testing techniques and methodologies',
    },
    {
      icon: '🛡️',
      title: 'Cybersecurity Fundamentals',
      description:
        'Master security principles, risk assessment, and threat analysis',
    },
    {
      icon: '🕵️',
      title: 'Digital Forensics',
      description: 'Investigate cyber crimes and analyze digital evidence',
    },
    {
      icon: '⚡',
      title: 'Network Security',
      description:
        'Secure networks against various attack vectors and vulnerabilities',
    },
  ];

  curriculum: CurriculumModule[] = [
    {
      week: 'Week 1-2',
      title: 'Security Fundamentals',
      topics: [
        'Cybersecurity Overview',
        'Threat Landscape Analysis',
        'Risk Assessment',
        'Security Frameworks',
      ],
      icon: '⚡',
      borderColor: 'border-red-500/30',
      gradientFrom: 'from-red-600/20',
      gradientTo: 'to-orange-600/20',
      badgeGradient: 'from-red-500 to-orange-500',
      iconColor: 'text-green-400',
    },
    {
      week: 'Week 3-4',
      title: 'Network Security',
      topics: [
        'Network Protocols',
        'Firewall Configuration',
        'Intrusion Detection',
        'VPN Security',
      ],
      icon: '🔗',
      borderColor: 'border-blue-500/30',
      gradientFrom: 'from-blue-600/20',
      gradientTo: 'to-purple-600/20',
      badgeGradient: 'from-blue-500 to-purple-500',
      iconColor: 'text-blue-400',
    },
    {
      week: 'Week 5-6',
      title: 'Ethical Hacking',
      topics: [
        'Penetration Testing',
        'Vulnerability Assessment',
        'Social Engineering',
        'Web App Security',
      ],
      icon: '🎯',
      borderColor: 'border-green-500/30',
      gradientFrom: 'from-green-600/20',
      gradientTo: 'to-teal-600/20',
      badgeGradient: 'from-green-500 to-teal-500',
      iconColor: 'text-green-400',
    },
    {
      week: 'Week 7-8',
      title: 'Digital Forensics',
      topics: [
        'Evidence Collection',
        'Malware Analysis',
        'Memory Forensics',
        'Mobile Forensics',
      ],
      icon: '🔍',
      borderColor: 'border-purple-500/30',
      gradientFrom: 'from-purple-600/20',
      gradientTo: 'to-pink-600/20',
      badgeGradient: 'from-purple-500 to-pink-500',
      iconColor: 'text-purple-400',
    },
    {
      week: 'Week 9-10',
      title: 'Advanced Topics',
      topics: [
        'Cloud Security',
        'IoT Security',
        'AI in Cybersecurity',
        'Capstone Project',
      ],
      icon: '🚀',
      borderColor: 'border-yellow-500/30',
      gradientFrom: 'from-yellow-600/20',
      gradientTo: 'to-red-600/20',
      badgeGradient: 'from-yellow-500 to-red-500',
      iconColor: 'text-yellow-400',
    },
  ];

  testimonials: Testimonial[] = [
    {
      name: 'Arjun Mehta',
      role: 'Cybersecurity Analyst at Accenture',
      image:
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face',
      rating: 5,
      text: 'This ethical hacking course opened doors to cybersecurity opportunities I never imagined. The hands-on labs were incredible!',
    },
    {
      name: 'Kavya Singh',
      role: 'Information Security Specialist at IBM',
      image:
        'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=face',
      rating: 5,
      text: 'From zero knowledge to becoming a certified ethical hacker in 3 months. The practical approach made all the difference.',
    },
    {
      name: 'Rajesh Kumar',
      role: 'Penetration Tester at Deloitte',
      image:
        'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face',
      rating: 5,
      text: 'Best investment in my career. The industry-relevant curriculum and expert mentorship helped me transition into cybersecurity.',
    },
  ];

  stats: Stat[] = [
    { number: '300+', label: 'Security Experts Trained' },
    { number: '98%', label: 'Certification Rate' },
    { number: '40+', label: 'Industry Partners' },
    { number: '4.8/5', label: 'Course Rating' },
  ];

  @HostListener('window:scroll')
  onScroll() {
    this.scrolled = window.pageYOffset > 50;
  }

  ngOnInit() {
    // Auto-rotate testimonials every 5 seconds
    this.testimonialSubscription = interval(5000).subscribe(() => {
      this.currentTestimonial =
        (this.currentTestimonial + 1) % this.testimonials.length;
    });
  }

  ngOnDestroy() {
    if (this.testimonialSubscription) {
      this.testimonialSubscription.unsubscribe();
    }
  }

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  setTestimonial(index: number) {
    this.currentTestimonial = index;
  }

  generateStars(rating: number): number[] {
    return Array(rating).fill(0);
  }

  // Navigation methods
  scrollToSection(sectionId: string) {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    this.isMenuOpen = false; // Close mobile menu after navigation
  }
}
