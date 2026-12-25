import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { CourseCard, type Course } from './CourseCard';

const state = vi.hoisted(() => ({ role: 'student' as string | null }));
vi.mock('@/hooks/useAuth', () => ({ useAuth: () => ({ profile: state.role ? { role: state.role } : null }) }));
vi.mock('@/lib/analytics', () => ({ logCourseDiscoveryEvent: vi.fn() }));
const course: Course = { id: 'p1', university_id: 'u1', name: 'Sample course', level: 'Bachelor', discipline: 'Business', duration_months: 36, tuition_currency: 'GBP', tuition_amount: 12000, university_name: 'Sample University', university_country: 'United Kingdom', university_city: 'London', instant_submission: true, applyUrl: '/student/applications/new?program=p1' };
const open = (value = course) => {
  render(<MemoryRouter><Routes>
    <Route path="/" element={<CourseCard course={value} />} />
    <Route path="/student/messages" element={<h1>Adviser messages</h1>} />
    <Route path="/free-consultation" element={<h1>Consultation</h1>} />
    <Route path="/dashboard/applications/new" element={<h1>Staff application</h1>} />
  </Routes></MemoryRouter>);
  fireEvent.click(screen.getByRole('button', { name: 'View details for Sample course' }));
};
describe('browse courses without student application actions', () => {
  it.each(['student', null])('offers adviser help, never submission or instant submission for %s', async (role) => {
    state.role = role;
    open();
    expect(screen.queryByRole('button', { name: /apply|submit application/i })).not.toBeInTheDocument();
    expect(screen.queryByText('Instant Submission')).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'View full program page' })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Ask an adviser about this course' }));
    expect(await screen.findByRole('heading', { name: role ? 'Adviser messages' : 'Consultation' })).toBeInTheDocument();
  });
  it.each(['agent', 'staff', 'admin'])('keeps submission for %s', async (role) => {
    state.role = role;
    open({ ...course, applyUrl: undefined });
    fireEvent.click(screen.getByRole('button', { name: 'Submit application for Sample course' }));
    expect(await screen.findByRole('heading', { name: 'Staff application' })).toBeInTheDocument();
  });
});