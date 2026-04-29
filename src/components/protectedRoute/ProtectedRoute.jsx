import React from 'react';
import { routeGuard } from '../../utils/routeGuard';
import NotAuthorized from '../../pages/notAuthorized/NotAuthorized';

/**
 * Protected Route Component
 * 
 * Wraps routes that require permission checks
 * Redirects to NotAuthorized page if user doesn't have permission
 * 
 * @param {React.ReactNode} children - The child component to render if authorized
 * @param {string} permission - Optional permission key to check
 * @param {boolean} skipGuard - If true, skip permission check (for public routes)
 */
const ProtectedRoute = ({ children, permission, skipGuard = false }) => {
    // Skip guard for public routes
    if (skipGuard) {
        return <>{children}</>;
    }

    // Check permission
    const hasPermission = routeGuard(permission);

    // If user doesn't have permission, show NotAuthorized page
    if (!hasPermission) {
        return <NotAuthorized />;
    }

    // Render the protected content
    return <>{children}</>;
};

export default ProtectedRoute;

