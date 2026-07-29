import { NextRequest, NextResponse } from 'next/server'
import { query } from '@/lib/db/client'
import { hashPassword } from '@/lib/auth/bcrypt'
import { generateToken } from '@/lib/auth/jwt'
import { RegisterRequest } from '@/lib/types'

export const dynamic = 'force-dynamic'

export async function POST(req: NextRequest) {
  try {
    const body: RegisterRequest = await req.json()

    // Validate input
    if (!body.email || !body.password) {
      return NextResponse.json(
        { success: false, error: 'Email and password are required' },
        { status: 400 }
      )
    }

    if (body.password.length < 8) {
      return NextResponse.json(
        { success: false, error: 'Password must be at least 8 characters' },
        { status: 400 }
      )
    }

    // Check if user exists
    const existingUser = await query('SELECT id FROM users WHERE email = $1', [body.email])

    if (existingUser.rowCount > 0) {
      return NextResponse.json(
        { success: false, error: 'Email already registered' },
        { status: 409 }
      )
    }

    // Hash password
    const passwordHash = await hashPassword(body.password)

    // Determine role
    const role = body.isDeveloper ? 'developer' : 'user'

    // Create user
    const userResult = await query(
      'INSERT INTO users (email, password_hash, role) VALUES ($1, $2, $3) RETURNING id, email, role',
      [body.email, passwordHash, role]
    )

    const user = userResult.rows[0]

    // If developer, create developer profile
    if (body.isDeveloper && body.companyName) {
      await query(
        'INSERT INTO developers (user_id, company_name) VALUES ($1, $2)',
        [user.id, body.companyName]
      )
    }

    // Generate token
    const token = generateToken({
      userId: user.id,
      email: user.email,
      role: user.role,
    })

    const response = NextResponse.json(
      {
        success: true,
        data: {
          user: {
            id: user.id,
            email: user.email,
            role: user.role,
          },
          token,
        },
      },
      { status: 201 }
    )

    // Set token as HTTP-only cookie
    response.cookies.set('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7, // 7 days
    })

    return response
  } catch (error) {
    console.error('Register error:', error)
    return NextResponse.json(
      { success: false, error: 'Registration failed' },
      { status: 500 }
    )
  }
}
