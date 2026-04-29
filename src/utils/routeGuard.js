import RoleActions from '../actions/RoleActions';

/**
 * Route Guard Utility
 * 
 * Checks if a user has permission to access a specific route
 * 
 * @param {string} permission - The permission key to check (e.g., 'admin.list')
 * @returns {boolean} - True if user has permission or no permission check needed, false otherwise
 */
export const routeGuard = (permission) => {
    // If no permission is specified, allow access
    if (!permission) {
        return true;
    }

    // Check if user has the required permission
    const hasPermission = RoleActions.getIfUserHavePermission(permission);
    
    return hasPermission;
};

/**
 * Route configuration helper
 * Maps routes to their required permissions
 */
export const ROUTE_PERMISSIONS = {
  '/dashboard': null,

  '/events': RoleActions.PERMISSIONS.EVENT.LIST,
  '/event-media-print-requests': RoleActions.PERMISSIONS.EVENT_MEDIA_PRINT_REQUEST.LIST,
  '/notification': RoleActions.PERMISSIONS.NOTIFICATION_CAMPAIGN.LIST,
  '/faq': RoleActions.PERMISSIONS.FAQ.LIST,
  '/tickets': RoleActions.PERMISSIONS.TICKET.LIST,
  '/interests': RoleActions.PERMISSIONS.INTEREST.LIST,
  '/price-package': RoleActions.PERMISSIONS.PRICE_PACKAGE.LIST,
  '/withdraw-requests': RoleActions.PERMISSIONS.WITHDRAW_REQUEST.LIST,
  '/payments': RoleActions.PERMISSIONS.PAYMENT.LIST,
  '/admins': RoleActions.PERMISSIONS.ADMIN.LIST,
  '/roles': RoleActions.PERMISSIONS.ROLE.LIST,

  '/update-profile': null,
  '/login': null,
  '/': null,
};

/**
 * Get permission for a specific route
 * 
 * @param {string} routePath - The route path to check
 * @returns {string|null} - The permission key or null if no permission needed
 */
export const getRoutePermission = (routePath) => {
    // First try exact match
    if (ROUTE_PERMISSIONS[routePath]) {
        return ROUTE_PERMISSIONS[routePath];
    }

    // Try to match dynamic routes (e.g., /restaurant-users/:restaurantId -> /restaurant-users/*)
    for (const route in ROUTE_PERMISSIONS) {
        const routePattern = route.replace(':restaurantId', '.*');
        const regex = new RegExp(`^${routePattern}$`);
        if (regex.test(routePath)) {
            return ROUTE_PERMISSIONS[route];
        }
    }

    // Default to null if no match found
    return null;
};

