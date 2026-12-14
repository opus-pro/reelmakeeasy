import { Logger } from '@storytake/common/logger'
import { UserInfo } from '@storytake/common/types/user'
import { ensureError } from '@storytake/common/utils/error-handler'

export function handleStoryModeStartWorkflowFailure(params: {
  error: unknown
  logger: Logger
  resolvedProjectId: string
  user: UserInfo
}): void {
  const { error, logger, resolvedProjectId, user } = params
  const err = ensureError(error)
  logger.error(
    `Failed to start Story Mode workflow ${JSON.stringify({
      projectId: resolvedProjectId,
      userId: user.sub,
      error: { message: err.message, name: err.name },
    })}`,
  )
}
