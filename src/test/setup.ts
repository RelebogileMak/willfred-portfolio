import { cleanup } from '@testing-library/react'
import { afterEach } from 'vitest'
import '@testing-library/jest-dom/vitest'

// Testing Library only unmounts between tests automatically when `globals` is
// enabled; this setup uses explicit imports, so clean up here instead.
afterEach(cleanup)
