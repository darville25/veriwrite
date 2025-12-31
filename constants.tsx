
import React from 'react';
import { Lesson, Job, Message } from './types';

export const TRAINING_LESSONS: Lesson[] = [
  { id: 'l1', week: 1, title: 'Introduction to Professional Copywriting', description: 'Master the fundamentals of persuasive writing and brand voice.', duration: '45 mins', isUnlocked: true },
  { id: 'l2', week: 1, title: 'SEO Best Practices for 2024', description: 'Learn how to rank content effectively without sacrificing quality.', duration: '60 mins', isUnlocked: true },
  { id: 'l3', week: 1, title: 'Technical Writing Fundamentals', description: 'Breaking down complex concepts for a general audience.', duration: '50 mins', isUnlocked: true },
  { id: 'l4', week: 1, title: 'Week 1 Milestone Assessment', description: 'Practical quiz covering topics from the first week.', duration: '30 mins', isUnlocked: true },
  { id: 'l5', week: 2, title: 'B2B vs B2C Writing Strategies', description: 'Tailoring your message to different market segments.', duration: '55 mins', isUnlocked: false },
  { id: 'l6', week: 2, title: 'Advanced Narrative Design', description: 'Using storytelling to drive conversions and engagement.', duration: '70 mins', isUnlocked: false },
  { id: 'l7', week: 2, title: 'Client Communication & Proposals', description: 'How to land high-ticket clients and manage expectations.', duration: '40 mins', isUnlocked: false },
  { id: 'l8', week: 2, title: 'Final Certification Prep', description: 'Everything you need to know for the final evaluation.', duration: '60 mins', isUnlocked: false },
];

export const MOCK_JOBS: Job[] = [
  {
    id: 'j1',
    title: 'Senior Fintech Content Strategist',
    company: 'NeoBank Solutions',
    niche: 'Finance',
    budget: '$1,200',
    wordCount: '2,500',
    deadline: '3 days',
    description: 'We are looking for a writer who understands high-level fintech concepts like DeFi and Open Banking to produce a series of whitepapers.',
    postedAt: '2h ago'
  },
  {
    id: 'j2',
    title: 'SaaS Case Study Specialist',
    company: 'CloudFlow Inc.',
    niche: 'SaaS',
    budget: '$450',
    wordCount: '1,200',
    deadline: '5 days',
    description: 'Interview our clients and turn their success stories into compelling PDF case studies that highlight our platform ROI.',
    postedAt: '4h ago'
  },
  {
    id: 'j3',
    title: 'E-commerce Product Description Lead',
    company: 'StyleHub',
    niche: 'Lifestyle',
    budget: '$800',
    wordCount: '5,000 (total)',
    deadline: '1 week',
    description: 'Fresh, snappy, and SEO-optimized product descriptions for a new summer collection of luxury home goods.',
    postedAt: '1d ago'
  },
  {
    id: 'j4',
    title: 'Ghostwriter for AI Thought Leadership',
    company: 'TechTrend Mag',
    niche: 'Technology',
    budget: '$600',
    wordCount: '1,500',
    deadline: '4 days',
    description: 'Craft high-quality LinkedIn articles and blog posts for a tech CEO focused on the ethical implications of Generative AI.',
    postedAt: '2d ago'
  }
];

export const MOCK_MESSAGES: Message[] = [
  { id: 'm1', sender: 'Sarah (Admin)', content: 'Welcome to VeriWrite! Your final evaluation is now pending review.', timestamp: '10:30 AM', isMe: false },
  { id: 'm2', sender: 'Me', content: 'Thank you! I am looking forward to the results.', timestamp: '10:35 AM', isMe: true },
];
