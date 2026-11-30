// https://docs.sentry.io/organization/integrations/integration-platform/webhooks/issue-alerts/
export type SentryIssueAlertPayload = {
  action: 'triggered'
  actor: {
    id: string
    name: string
    type: string
  }
  data: {
    event: {
      _ref: number
      _ref_version: number
      contexts: {
        browser?: { name: string; type: string; version: string }
        os?: { name: string; type: string; version: string }
        /** Replay 연결 시에만 존재 */
        replay?: { replay_id?: string }
        [key: string]: unknown
      }
      culprit: string | null
      datetime: string
      dist: string | null
      event_id: string
      exception?: {
        values: Array<{
          mechanism: {
            data: Record<string, unknown> | null
            description: string | null
            handled: boolean | null
            help_link: string | null
            meta: Record<string, unknown> | null
            synthetic: boolean | null
            type: string
          } | null
          stacktrace: {
            frames: Array<{
              abs_path: string | null
              colno: number | null
              context_line: string | null
              data: Record<string, unknown> | null
              errors: unknown[] | null
              filename: string | null
              function: string | null
              image_addr: string | null
              in_app: boolean
              instruction_addr: string | null
              lineno: number | null
              module: string | null
              package: string | null
              platform: string | null
              post_context: string[] | null
              pre_context: string[] | null
              raw_function: string | null
              symbol: string | null
              symbol_addr: string | null
              trust: string | null
              vars: Record<string, unknown> | null
            }>
          } | null
          type: string
          value: string
        }>
      }
      fingerprint: string[]
      grouping_config: {
        enhancements: string
        id: string
      }
      hashes: string[]
      issue_url: string
      issue_id: string
      key_id: string
      level: 'fatal' | 'error' | 'warning' | 'info' | 'debug'
      location: string | null
      logger: string
      message: string
      metadata: {
        filename?: string
        type?: string
        value?: string
      }
      platform: string
      /** 프로젝트 숫자 ID (이름 없음) */
      project: number
      received: number
      release: string | null
      request: {
        cookies: unknown
        data: unknown
        env: Record<string, string> | null
        fragment: string | null
        /** [key, value] 쌍 목록 */
        headers: Array<[string, string]>
        inferred_content_type: string | null
        method: string | null
        query_string: Array<[string, string]>
        url: string | null
      } | null
      sdk: {
        integrations: string[]
        name: string
        packages: Array<{ name: string; version: string }>
        version: string
      }
      /** [key, value] 쌍 목록 */
      tags: Array<[string, string]>
      time_spent: number | null
      timestamp: number
      title: string
      type: string
      /** API 이벤트 링크 */
      url: string
      user: {
        id?: string
        email?: string
        ip_address?: string
      } | null
      version: string
      /** 대시보드 이벤트 링크 */
      web_url: string
    }
    triggered_rule: string
    issue_alert: {
      title: string
      settings: Array<{ name: string; value: string }>
    }
  }
  installation: {
    uuid: string
  }
}
