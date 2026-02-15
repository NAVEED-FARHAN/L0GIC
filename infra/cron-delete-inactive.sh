#!/bin/bash
# Run daily: 0 2 * * * /path/to/cron-delete-inactive.sh
psql $DATABASE_URL <<EOF
UPDATE users
SET deleted_at = NOW(),
    username = 'deleted_' || id::text,
    email = id::text || '@deleted.local',
    password_hash = ''
WHERE last_active_at < NOW() - INTERVAL '180 days'
  AND deleted_at IS NULL;
EOF
echo "Inactive users cleaned: $(date)"
