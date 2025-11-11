import { NextRequest, NextResponse } from 'next/server'

// Simple Groq API call without SDK
async function callGroqAPI(prompt: string, apiKey: string | undefined) {
  if (!apiKey) {
    throw new Error('GROQ_API_KEY not configured')
  }

  const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: 'llama-3.1-8b-instant',
      messages: [
        {
          role: 'system',
          content: 'You are an AI digital twin. Answer questions as if you are the person, speaking in first person about your background, skills, and experience.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      temperature: 0.7,
      max_tokens: 500
    })
  })

  if (!response.ok) {
    throw new Error(`Groq API error: ${response.statusText}`)
  }

  const data = await response.json() as { choices: Array<{ message: { content: string } }> }
  return data.choices[0]?.message?.content || 'No response generated'
}

// Simple in-memory digital twin data (replace with your actual data source)
const digitalTwinData: Record<string, unknown> = {
  personal: {
    name: 'Gamaliel Rei V. Quintos',
    title: 'BSIT Student & Software Engineer',
    location: 'Philippines',
    summary: 'Passionate IT student pursuing BSIT at St. Paul University Philippines with experience in full-stack development and AI integration'
  },
  skills: {
    technical: ['React', 'Next.js', 'TypeScript', 'Node.js', 'Python'],
    soft_skills: ['Leadership', 'Problem-solving', 'Communication']
  },
  experience: [
    {
      company: 'Tech Company',
      title: 'Developer',
      duration: '2 years',
      description: 'Built and maintained various features'
    }
  ]
}

interface MCPRequest {
  jsonrpc: '2.0'
  id: string | number
  method: string
  params?: Record<string, unknown>
}

interface MCPResponse {
  jsonrpc: '2.0'
  id: string | number
  result?: unknown
  error?: {
    code: number
    message: string
  }
}

function createResponse(id: string | number, result: unknown): MCPResponse {
  return {
    jsonrpc: '2.0',
    id,
    result
  }
}

function createError(id: string | number, code: number, message: string): MCPResponse {
  return {
    jsonrpc: '2.0',
    id,
    error: { code, message }
  }
}

async function queryDigitalTwin(question: string): Promise<string> {
  try {
    const contextText = JSON.stringify(digitalTwinData, null, 2)
    
    const prompt = `You are a digital twin representing a professional. Answer the following question based on this profile data:

${contextText}

Question: ${question}

Provide a helpful, professional response in first person.`

    return await callGroqAPI(prompt, process.env.GROQ_API_KEY)
  } catch (error) {
    console.error('Error querying digital twin:', error)
    throw error
  }
}

export async function POST(request: NextRequest): Promise<NextResponse<MCPResponse>> {
  try {
    const body: MCPRequest = await request.json()

    const { jsonrpc, id, method, params } = body

    // Validate JSON-RPC format
    if (jsonrpc !== '2.0' || id === undefined || method === undefined) {
      return NextResponse.json(
        createError(id ?? -1, -32600, 'Invalid Request'),
        { status: 400 }
      )
    }

    // Handle different MCP methods
    switch (method) {
      case 'ping':
        return NextResponse.json(createResponse(id, { message: 'pong' }))

      case 'query_digital_twin': {
        const question = params?.question as string | undefined
        if (!question) {
          return NextResponse.json(
            createError(id, -32602, 'Missing question parameter')
          )
        }

        const answer = await queryDigitalTwin(question)
        return NextResponse.json(
          createResponse(id, {
            question,
            answer,
            timestamp: new Date().toISOString()
          })
        )
      }

      case 'get_profile':
        return NextResponse.json(
          createResponse(id, digitalTwinData)
        )

      default:
        return NextResponse.json(
          createError(id, -32601, 'Method not found'),
          { status: 404 }
        )
    }
  } catch (error) {
    console.error('MCP Server error:', error)
    return NextResponse.json(
      createError(-1, -32603, 'Internal server error'),
      { status: 500 }
    )
  }
}
