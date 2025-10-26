-- Migration: 0001_initial_schema.sql
-- Created at: <<CURRENT_TIMESTAMP>>

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Table: packages
-- Stores the different subscription packages available (e.g., Bronze, Silver, Diamond).
CREATE TABLE IF NOT EXISTS packages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(50) NOT NULL UNIQUE,
    price_monthly NUMERIC(10, 2) NOT NULL DEFAULT 0.00,
    features JSONB,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

COMMENT ON TABLE packages IS 'Stores subscription packages like Bronze, Silver, and Diamond.';
COMMENT ON COLUMN packages.name IS 'The unique name of the package (e.g., Silver).';
COMMENT ON COLUMN packages.price_monthly IS 'The monthly price for the package.';
COMMENT ON COLUMN packages.features IS 'A JSON object detailing the features included in the package.';


-- Table: users
-- Stores user account information. Each user is associated with a package.
CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) NOT NULL UNIQUE,
    name VARCHAR(255),
    password_hash VARCHAR(255) NOT NULL,
    package_id UUID,
    role VARCHAR(20) NOT NULL DEFAULT 'user' CHECK (role IN ('user', 'admin')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT fk_package
        FOREIGN KEY(package_id) 
        REFERENCES packages(id)
        ON DELETE SET NULL
);

COMMENT ON TABLE users IS 'Stores user accounts and their associated subscription package.';
COMMENT ON COLUMN users.email IS 'The user''s unique email address, used for login.';
COMMENT ON COLUMN users.package_id IS 'Foreign key referencing the package this user is subscribed to.';
COMMENT ON COLUMN users.role IS 'The role of the user (e.g., ''user'' or ''admin'').';


-- Table: invitations
-- Stores the details for each wedding invitation created by a user.
CREATE TABLE IF NOT EXISTS invitations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL,
    slug VARCHAR(100) NOT NULL UNIQUE,
    title VARCHAR(255) NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'expired')),
    invitation_data JSONB,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT fk_user
        FOREIGN KEY(user_id) 
        REFERENCES users(id)
        ON DELETE CASCADE
);

COMMENT ON TABLE invitations IS 'Stores the data for each wedding invitation created by a user.';
COMMENT ON COLUMN invitations.user_id IS 'Foreign key referencing the user who owns this invitation.';
COMMENT ON COLUMN invitations.slug IS 'The unique URL slug for the invitation (e.g., ''nuna-rafi'').';
COMMENT ON COLUMN invitations.invitation_data IS 'A JSON object containing all the details of the invitation (couple info, events, design choices, etc.).';


-- Create Indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_invitations_slug ON invitations(slug);
CREATE INDEX IF NOT EXISTS idx_invitations_user_id ON invitations(user_id);

-- ---
-- Down Migration
-- ---
-- DROP TABLE IF EXISTS invitations;
-- DROP TABLE IF EXISTS users;
-- DROP TABLE IF EXISTS packages;
-- DROP EXTENSION IF EXISTS "uuid-ossp";
