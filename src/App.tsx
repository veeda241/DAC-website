import React, { useState, useEffect, useRef, useCallback, lazy, Suspense } from 'react';
import {
    supabase,
    fetchEvents,
    createEvent,
    updateEvent,
    fetchTasks,
    createTask,
    fetchReports,
    fetchReportsMetadata,
    createReport,
    updateReport,
    deleteReport,
    fetchPhotos,
    createPhoto,
    updateTaskStatus,
    fetchTeamMembers,
    createTeamMember,
    updateTeamMember,
    deleteTeamMember,
    reorderTeamMembers
} from './services/supabaseService';
import LandingPage from './components/LandingPage';
import LoadingScreen from './components/LoadingScreen';
import { User, ClubEvent, Task, ActivityLog, Notification, UserRole, ClubReport, Photo, TaskStatus, TeamMember, PageView } from './types';
import { MOCK_USERS, MOCK_REPORTS, MOCK_MENTORS, MOCK_TEAM } from './constants';
import { ThemeProvider } from './contexts/ThemeContext';

const Dashboard = lazy(() => import('./components/Dashboard'));
const Auth = lazy(() => import('./components/Auth'));
const Chatbot = lazy(() => import('./components/Chatbot'));
const Iridescence = lazy(() => import('./components/Iridescence'));

const App: React.FC = () => {
    // Global State
    const [currentUser, setCurrentUser] = useState<User | null>(null);
    const [showAuthModal, setShowAuthModal] = useState(false);
    const [authMode, setAuthMode] = useState<'login' | 'register'>('login');

    // Data State
    const [events, setEvents] = useState<ClubEvent[]>([]);
    const [tasks, setTasks] = useState<Task[]>([]);
    const [users, setUsers] = useState<User[]>(MOCK_USERS);
    const [reports, setReports] = useState<ClubReport[]>(MOCK_REPORTS);
    const [photos, setPhotos] = useState<Photo[]>([]);
    const [teamMembers, setTeamMembers] = useState<TeamMember[]>(() => [
        ...MOCK_MENTORS.map((m, i) => ({ ...m, memberType: 'mentor' as const, displayOrder: i })),
        ...MOCK_TEAM.map((m, i) => ({ ...m, memberType: 'team' as const, displayOrder: i })),
    ]);

    // Dynamic State
    const [activityLog, setActivityLog] = useState<ActivityLog[]>([]);
    const [notifications, setNotifications] = useState<Notification[]>([]);

    const usersLoadedRef = useRef(false);
    const tasksLoadedRef = useRef(false);
    const photosLoadedRef = useRef(false);
    const teamMembersLoadedRef = useRef(false);
    const reportsLoadedRef = useRef<'none' | 'meta' | 'full'>('none');

    // Show intro loading video on page load
    const [isLoading, setIsLoading] = useState(true);

    // Defer mounting non-critical overlays slightly until idle so hero paints first
    const [mountIdleWidgets, setMountIdleWidgets] = useState(false);
    useEffect(() => {
        const w = window as any;
        if (typeof w.requestIdleCallback === 'function') {
            const id = w.requestIdleCallback(() => setMountIdleWidgets(true), { timeout: 1200 });
            return () => w.cancelIdleCallback?.(id);
        }
        const timer = setTimeout(() => setMountIdleWidgets(true), 400);
        return () => clearTimeout(timer);
    }, []);

    // Fetch lightweight initial public events; defer photos, reports, and team_members until needed
    useEffect(() => {
        fetchEvents().then(setEvents).catch(err => console.error('Failed to load events:', err));
    }, []);

    const ensureTeamMembersLoaded = useCallback(() => {
        if (teamMembersLoadedRef.current) return;
        teamMembersLoadedRef.current = true;
        fetchTeamMembers().then(setTeamMembers).catch(err => console.error('Failed to load team members:', err));
    }, []);

    const ensurePhotosLoaded = useCallback(() => {
        if (photosLoadedRef.current) return;
        photosLoadedRef.current = true;
        fetchPhotos().then(setPhotos).catch(err => console.error('Failed to load photos:', err));
    }, []);

    const ensureReportsLoaded = useCallback((full = false) => {
        if (full && reportsLoadedRef.current === 'full') return;
        if (!full && reportsLoadedRef.current !== 'none') return;
        reportsLoadedRef.current = full ? 'full' : 'meta';
        const fetcher = full ? fetchReports : fetchReportsMetadata;
        fetcher()
            .then(reportsData => {
                if (reportsData.length > 0) {
                    setReports(reportsData);
                } else {
                    setReports([...MOCK_REPORTS]);
                }
            })
            .catch(err => console.error('Failed to load reports:', err));
    }, []);

    const handleLandingPageChange = useCallback((page: PageView) => {
        if (page === 'events' || page === 'photos') {
            ensurePhotosLoaded();
        } else if (page === 'reports') {
            ensureReportsLoaded(false);
        } else if (page === 'members') {
            ensureTeamMembersLoaded();
        }
    }, [ensurePhotosLoaded, ensureReportsLoaded, ensureTeamMembersLoaded]);

    // Lazy-fetch users only when Auth modal opens or user logs in
    useEffect(() => {
        if ((!showAuthModal && !currentUser) || usersLoadedRef.current || !supabase) return;
        usersLoadedRef.current = true;
        supabase
            .from('users')
            .select('*')
            .then(({ data: userData, error: userError }) => {
                if (!userError && userData) {
                    const mergedUsers = [...MOCK_USERS];
                    (userData as User[]).forEach(dbUser => {
                        if (!mergedUsers.some(mockUser => mockUser.email.toLowerCase() === dbUser.email.toLowerCase())) {
                            mergedUsers.push(dbUser);
                        }
                    });
                    setUsers(mergedUsers);
                }
            });
    }, [showAuthModal, currentUser]);

    // Lazy-fetch tasks, full reports, and photos only after login (Dashboard)
    useEffect(() => {
        if (!currentUser) return;
        if (!tasksLoadedRef.current) {
            tasksLoadedRef.current = true;
            fetchTasks().then(setTasks).catch(err => console.error('Failed to load tasks:', err));
        }
        ensurePhotosLoaded();
        ensureTeamMembersLoaded();
        ensureReportsLoaded(true);
    }, [currentUser, ensurePhotosLoaded, ensureReportsLoaded]);

    const handleLogin = (user: User) => {
        setCurrentUser(user);
        setShowAuthModal(false);
        addNotification(`Welcome back, ${user.name}!`, 'success');
    };

    const handleRegister = async (name: string, email: string) => {
        if (!supabase) {
            addNotification('Database connection missing.', 'error');
            return;
        }

        const newUser: User = {
            id: `user-${Date.now()}`, // Supabase can generate UUIDs, but we'll keep this for now.
            name,
            email,
            role: UserRole.MEMBER,
            avatar: `https://i.pravatar.cc/150?u=${Date.now()}`
        };

        const { data, error } = await supabase
            .from('users')
            .insert([newUser])
            .select();

        if (error) {
            console.error('Error registering user:', error);
            addNotification('Failed to register user.', 'error');
            return;
        }

        if (data && data.length > 0) {
            const registeredUser = data[0] as User;
            setUsers(prev => [...prev, registeredUser]);
            setCurrentUser(registeredUser);
            setShowAuthModal(false);
            addNotification(`Welcome to Data Analytics Club, ${name}!`, 'success');
            addActivity('New Member Joined', `${name} joined the club.`);
        }
    };

    const handleLogout = () => {
        setCurrentUser(null);
        setNotifications([]);
    };

    const handleUpdateUser = async (updatedUser: User) => {
        if (!supabase) {
            addNotification('Database connection missing.', 'error');
            return;
        }

        const { error } = await supabase
            .from('users')
            .update(updatedUser)
            .eq('id', updatedUser.id);

        if (error) {
            console.error('Error updating user:', error);
            addNotification('Failed to update user.', 'error');
            return;
        }

        if (currentUser && currentUser.id === updatedUser.id) {
            setCurrentUser(updatedUser);
        }
        setUsers(prev => prev.map(u => u.id === updatedUser.id ? updatedUser : u));

        if (currentUser && currentUser.id === updatedUser.id) {
            addNotification('Profile updated successfully', 'success');
            addActivity('Updated Profile', 'Changed account details');
        } else {
            addNotification(`User ${updatedUser.name}'s profile updated.`, 'info');
        }
    };

    const handleDeleteUser = async (userId: string) => {
        if (!supabase) {
            addNotification('Database connection missing.', 'error');
            return;
        }

        const { error } = await supabase
            .from('users')
            .delete()
            .eq('id', userId);

        if (error) {
            console.error('Error deleting user:', error);
            addNotification('Failed to delete user.', 'error');
            return;
        }

        setUsers(prev => prev.filter(u => u.id !== userId));
        setTasks(prev => prev.map(t => t.assigneeId === userId ? { ...t, assigneeId: null } : t));
        addNotification('User removed and tasks unassigned', 'info');
    };

    // --- New Create Handlers ---

    const handleCreateEvent = async (eventData: Omit<ClubEvent, 'id'>) => {
        const newEvent = await createEvent(eventData);
        if (newEvent) {
            setEvents(prev => [...prev, newEvent]);
            addActivity('Created Event', newEvent.title);
            addNotification('Event created successfully!', 'success');
        } else {
            addNotification('Failed to create event.', 'error');
        }
    };

    const handleUpdateEvent = async (updatedEvent: ClubEvent) => {
        // Update in Supabase if connected
        if (supabase) {
            const updated = await updateEvent(updatedEvent);
            if (!updated) {
                addNotification('Failed to save event to database', 'error');
                return;
            } else {
                addNotification('Event updated and saved!', 'success');
                setEvents(prev => prev.map(e => e.id === updated.id ? updated : e));
                addActivity('Updated Event', updated.title);
            }
        } else {
            addNotification('Database disconnected. Update failed.', 'error');
        }
    };

    const handleCreateTask = async (taskData: Omit<Task, 'id'>) => {
        const newTask = await createTask(taskData);
        if (newTask) {
            setTasks(prev => [...prev, newTask]);
            // Use assignee name if available
            const assignee = users.find(u => u.id === taskData.assigneeId);
            addActivity('Assigned Task', `${newTask.title} to ${assignee ? assignee.name : 'Unassigned'}`);
            addNotification('Task created successfully!', 'success');
        } else {
            addNotification('Failed to create task.', 'error');
        }
    };

    const handleCreateReport = async (reportData: Omit<ClubReport, 'id'>): Promise<ClubReport | null> => {
        const newReport = await createReport(reportData);
        if (newReport) {
            setReports(prev => [newReport, ...prev]); // Add to top
            addActivity('Published Report', newReport.title);
            addNotification('Report published successfully!', 'success');
            return newReport;
        } else {
            addNotification('Failed to publish report.', 'error');
            return null;
        }
    };

    const handleCreatePhoto = async (photoData: Omit<Photo, 'id'>) => {
        const newPhoto = await createPhoto(photoData);
        if (newPhoto) {
            setPhotos(prev => [newPhoto, ...prev]);
            addActivity('Uploaded Photo', `Added to Gallery: ${newPhoto.caption}`);
            addNotification('Photo uploaded successfully!', 'success');
        } else {
            addNotification('Failed to upload photo.', 'error');
        }
    };

    const handleUpdateReport = async (updatedReport: ClubReport) => {
        // Optimistic update
        setReports(prev => prev.map(r => r.id === updatedReport.id ? updatedReport : r));

        // Check if this is a "mock" report (ID is short like 'rep_7') or a real DB report (UUID)
        // If it's a mock report, we can't "update" it in DB because it doesn't exist there.
        // We should "create" it instead, and then swap the ID.
        const isMockReport = updatedReport.id.length < 20; // UUIDs are 36 chars

        if (isMockReport) {
            // Remove the mock ID so Supabase/Service generates a new one or handles it
            const { id, ...reportData } = updatedReport;
            const newReport = await createReport(reportData);

            if (newReport) {
                // Replace the mock report in state with the new real report
                setReports(prev => prev.map(r => r.id === updatedReport.id ? newReport : r));
                addActivity('Published Edited Report', newReport.title);
                addNotification('Report saved to database!', 'success');
            } else {
                addNotification('Failed to save editable report to database', 'error');
            }
        } else {
            // It's a real report, update it
            const result = await updateReport(updatedReport);
            if (result) {
                addActivity('Updated Report', updatedReport.title);
                addNotification('Report updated successfully!', 'success');
            } else {
                addNotification('Failed to update report in database', 'error');
            }
        }
    };

    const handleUpdateTaskStatus = async (taskId: string, status: TaskStatus) => {
        const updatedTask = await updateTaskStatus(taskId, status);
        if (updatedTask) {
            setTasks(prev => prev.map(t => t.id === taskId ? updatedTask : t));

            let action = 'Updated Task';
            if (status === TaskStatus.IN_PROGRESS) action = 'Started Task';
            if (status === TaskStatus.COMPLETED) action = 'Completed Task';
            addActivity(action, updatedTask.title);
        } else {
            addNotification('Failed to update task status', 'error');
        }
    };

    const addActivity = (action: string, details?: string) => {
        if (!currentUser) return;
        const newLog: ActivityLog = {
            id: `act-${Date.now()}`,
            userId: currentUser.id,
            action,
            details,
            timestamp: new Date()
        };
        setActivityLog(prev => [...prev, newLog]);
    };

    const addNotification = (message: string, type: 'success' | 'info' | 'error') => {
        const id = `notif-${Date.now()}`;
        setNotifications(prev => [...prev, { id, message, type }]);
        setTimeout(() => {
            setNotifications(prev => prev.filter(n => n.id !== id));
        }, 3000);
    };

    const removeNotification = (id: string) => {
        setNotifications(prev => prev.filter(n => n.id !== id));
    };

    const handleDeleteEvent = async (eventId: string) => {
        // Try to delete from Supabase if connected
        if (supabase) {
            const { error } = await supabase.from('events').delete().eq('id', eventId);
            if (error) {
                console.log('Supabase delete failed (may be a local event):', error.message);
            }
        }
        // Always remove from local state
        setEvents(prev => prev.filter(e => e.id !== eventId));
        addActivity('Deleted Event', `Event with ID ${eventId} removed.`);
        addNotification('Event deleted successfully', 'success');
    };

    const handleDeleteTask = async (taskId: string) => {
        if (!supabase) return;
        // In a real app, delete from Supabase
        const { error } = await supabase.from('tasks').delete().eq('id', taskId);
        if (error) {
            addNotification('Failed to delete task', 'error');
            return;
        }
        setTasks(prev => prev.filter(t => t.id !== taskId));
        addActivity('Deleted Task', `Task with ID ${taskId} removed.`);
    };

    const handleDeleteReport = async (reportId: string) => {
        const success = await deleteReport(reportId);
        if (success) {
            setReports(prev => prev.filter(r => r.id !== reportId));
            addActivity('Deleted Report', 'Report removed from database.');
            addNotification('Report deleted successfully', 'success');
        } else {
            addNotification('Failed to delete report from database', 'error');
        }
    };

    // Team Member Handlers
    const handleCreateTeamMember = async (data: Omit<TeamMember, 'id'>) => {
        const result = await createTeamMember(data);
        if (result) {
            setTeamMembers(prev => [...prev, result]);
            addActivity('Added Team Member', result.name);
            addNotification(`Added ${result.name} to roster`, 'success');
        } else {
            addNotification('Failed to add team member', 'error');
        }
    };

    const handleUpdateTeamMember = async (data: TeamMember) => {
        const result = await updateTeamMember(data);
        if (result) {
            setTeamMembers(prev => prev.map(m => m.id === result.id ? result : m));
            addActivity('Updated Team Member', result.name);
            addNotification(`Updated ${result.name}`, 'success');
        } else {
            addNotification('Failed to update team member', 'error');
        }
    };

    const handleDeleteTeamMember = async (id: string) => {
        const success = await deleteTeamMember(id);
        if (success) {
            setTeamMembers(prev => prev.filter(m => m.id !== id));
            addActivity('Removed Team Member', `ID: ${id}`);
            addNotification('Team member removed', 'success');
        } else {
            addNotification('Failed to remove team member', 'error');
        }
    };

    const handleReorderTeamMember = async (id: string, direction: 'up' | 'down', siblings: TeamMember[]) => {
        const sorted = [...siblings].sort((a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0));
        const idx = sorted.findIndex(m => m.id === id);
        const swapIdx = direction === 'up' ? idx - 1 : idx + 1;
        if (idx < 0 || swapIdx < 0 || swapIdx >= sorted.length) return;

        // Optimistic UI update
        const a = sorted[idx];
        const b = sorted[swapIdx];
        const aOrder = a.displayOrder ?? idx;
        const bOrder = b.displayOrder ?? swapIdx;
        setTeamMembers(prev => prev.map(m => {
            if (m.id === a.id) return { ...m, displayOrder: bOrder };
            if (m.id === b.id) return { ...m, displayOrder: aOrder };
            return m;
        }));

        const success = await reorderTeamMembers(id, direction, siblings);
        if (!success) {
            // Revert on failure
            setTeamMembers(prev => prev.map(m => {
                if (m.id === a.id) return { ...m, displayOrder: aOrder };
                if (m.id === b.id) return { ...m, displayOrder: bOrder };
                return m;
            }));
            addNotification('Failed to reorder members', 'error');
        }
    };

    return (
        <ThemeProvider>
        <>
            {mountIdleWidgets && (
                <Suspense fallback={null}>
                    <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', zIndex: -1, pointerEvents: 'none' }}>
                        <Iridescence
                          color={[0.05, 0.1, 0.25]}
                          mouseReact={true}
                          amplitude={0.1}
                          speed={1}
                        />
                    </div>
                </Suspense>
            )}
            {/* Main Content Rendered Immediately */}
            {!currentUser ? (
                <>
                    <LandingPage
                        events={events}
                        reports={reports}
                        photos={photos}
                        teamMembers={teamMembers}
                        onLoginClick={() => { setAuthMode('login'); setShowAuthModal(true); }}
                        onRegisterClick={() => { setAuthMode('register'); setShowAuthModal(true); }}
                        onPageChange={handleLandingPageChange}
                    />
                    {showAuthModal && (
                        <Suspense fallback={null}>
                            <Auth
                                users={users}
                                onLogin={handleLogin}
                                onRegister={handleRegister}
                                onCancel={() => setShowAuthModal(false)}
                                initialMode={authMode}
                            />
                        </Suspense>
                    )}
                </>
            ) : (
                <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-slate-400">Loading dashboard...</div>}>
                    <Dashboard
                        user={currentUser}
                        users={users}
                        events={events}
                        tasks={tasks}
                        reports={reports}
                        photos={photos}
                        onCreateEvent={handleCreateEvent}
                        onCreateTask={handleCreateTask}
                        onCreateReport={handleCreateReport}
                        onCreatePhoto={handleCreatePhoto}
                        onUpdateTaskStatus={handleUpdateTaskStatus}
                        onUpdateEvent={handleUpdateEvent}
                        onUpdateReport={handleUpdateReport}
                        setEvents={setEvents}
                        setTasks={setTasks}
                        setReports={setReports}
                        setPhotos={setPhotos}
                        onUpdateUser={handleUpdateUser}
                        onDeleteUser={handleDeleteUser}
                        onDeleteEvent={handleDeleteEvent}
                        onDeleteTask={handleDeleteTask}
                        onDeleteReport={handleDeleteReport}
                        activityLog={activityLog}
                        addActivity={addActivity}
                        notifications={notifications}
                        removeNotification={removeNotification}
                        onLogout={handleLogout}
                        teamMembers={teamMembers}
                        setTeamMembers={setTeamMembers}
                        onCreateTeamMember={handleCreateTeamMember}
                        onUpdateTeamMember={handleUpdateTeamMember}
                        onDeleteTeamMember={handleDeleteTeamMember}
                        onReorderTeamMember={handleReorderTeamMember}
                    />
                </Suspense>
            )}

            {/* Qwalt Chatbot - Deferred until idle */}
            {mountIdleWidgets && (
                <Suspense fallback={null}>
                    <Chatbot />
                </Suspense>
            )}

            {/* Loading Screen Overlay */}
            {isLoading && (
                <LoadingScreen onFinished={() => setIsLoading(false)} />
            )}
        </>
        </ThemeProvider>
    );
};

export default App;
