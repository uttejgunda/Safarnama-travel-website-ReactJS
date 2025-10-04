// Migration script to move users from localStorage to MongoDB
// This is a client-side script that should be run in the browser console

function migrateLocalStorageUsers() {
  try {
    console.log('🔄 Starting localStorage to MongoDB migration...');

    // Get users from localStorage
    const localUsers = JSON.parse(localStorage.getItem('wanderwise_users') || '[]');
    const currentUser = JSON.parse(localStorage.getItem('wanderwise_user') || 'null');

    console.log(`📊 Found ${localUsers.length} users in localStorage`);

    if (localUsers.length === 0) {
      console.log('ℹ️ No users found in localStorage to migrate');
      return;
    }

    // Migrate each user
    localUsers.forEach(async (user, index) => {
      try {
        if (!user.email || !user.password) {
          console.log(`⚠️ Skipping user ${index + 1}: Missing email or password`);
          return;
        }

        const response = await fetch('/api/auth/signup', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            name: user.name || user.email.split('@')[0],
            email: user.email,
            password: user.password
          }),
        });

        const result = await response.json();

        if (result.success) {
          console.log(`✅ Migrated user: ${user.email}`);
        } else if (result.error.includes('already exists')) {
          console.log(`ℹ️ User already exists in MongoDB: ${user.email}`);
        } else {
          console.log(`❌ Failed to migrate user ${user.email}: ${result.error}`);
        }
      } catch (error) {
        console.error(`❌ Error migrating user ${user.email}:`, error);
      }
    });

    // Clean up localStorage after successful migration
    setTimeout(() => {
      const confirmCleanup = confirm(
        'Migration completed! Do you want to clear the old localStorage data?\n\n' +
        'This will remove the old user data from localStorage. ' +
        'Make sure all users have been successfully migrated to MongoDB first.'
      );

      if (confirmCleanup) {
        localStorage.removeItem('wanderwise_users');
        localStorage.removeItem('wanderwise_user');
        console.log('🧹 Cleared localStorage data');
        console.log('✅ Migration completed successfully!');
      }
    }, 5000); // Wait 5 seconds for all API calls to complete

  } catch (error) {
    console.error('❌ Migration failed:', error);
  }
}

// Instructions for users
console.log(`
📋 localStorage to MongoDB Migration Instructions:

1. Open your browser's Developer Tools (F12)
2. Go to the Console tab
3. Copy and paste this entire script
4. Run: migrateLocalStorageUsers()
5. Wait for the migration to complete
6. Confirm cleanup when prompted

Note: This will attempt to migrate all users from localStorage to MongoDB.
Users will need to log in again after migration.
`);

// Export the function for manual execution
window.migrateLocalStorageUsers = migrateLocalStorageUsers;
