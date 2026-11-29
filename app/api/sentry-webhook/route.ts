import { after, type NextRequest, NextResponse } from 'next/server'
import type { SentryIssueAlertPayload } from './sentry-webhook.types'

const DISCORD_BOT_TOKEN = process.env.DISCORD_BOT_TOKEN
const DISCORD_CHANNEL_ID = process.env.DISCORD_CHANNEL_ID

export const POST = async (req: NextRequest) => {
  const { action, data } = (await req.json()) as SentryIssueAlertPayload

  if (action !== 'triggered') return NextResponse.json({ ok: true })

  const event = data?.event
  const title = event?.title || 'Unknown Error'
  const url = event?.web_url || (event?.issue_id ? `https://jobdori.sentry.io/issues/${event.issue_id}/` : '')
  const level = event?.level || 'error'
  const rule = data?.triggered_rule || ''
  const replayId = event?.contexts?.replay?.replay_id || event?.tags?.find(([k]) => k === 'replayId')?.[1]
  const replayUrl = replayId ? `https://jobdori.sentry.io/replays/${replayId}/` : ''
  const levelEmoji = { error: '🔴', warning: '🟡', info: '🔵' }[level as string] ?? '🔴'

  after(async () => {
    const msgRes = await fetch(`https://discord.com/api/v10/channels/${DISCORD_CHANNEL_ID}/messages`, {
      method: 'POST',
      headers: {
        Authorization: `Bot ${DISCORD_BOT_TOKEN}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        content: `${levelEmoji} **${rule ? `[${rule}] ` : ''}${title}**\n${url}${replayUrl ? `\n🎬 Replay: ${replayUrl}` : ''}`
      })
    })

    const msg = await msgRes.json()

    await fetch(`https://discord.com/api/v10/channels/${DISCORD_CHANNEL_ID}/messages/${msg.id}/threads`, {
      method: 'POST',
      headers: {
        Authorization: `Bot ${DISCORD_BOT_TOKEN}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        name: `${levelEmoji} ${title}`.slice(0, 100),
        auto_archive_duration: 1440
      })
    })
  })

  return NextResponse.json({ ok: true })
}
