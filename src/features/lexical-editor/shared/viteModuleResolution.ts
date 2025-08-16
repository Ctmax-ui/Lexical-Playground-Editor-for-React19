/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 */

import type {Alias} from 'vite';

// Node.js modules are not available in browser environment
// import * as fs from 'node:fs';
// import * as path from 'node:path';

const sourceModuleResolution = (): Alias[] => {
  // For standalone lexical playground, return empty array since we don't have monorepo packages
  return [];
};

const distModuleResolution = (): Alias[] => {
  // For standalone lexical playground, return empty array since we don't have monorepo packages
  return [];
};

export default function moduleResolution(
  environment: 'source' | 'development' | 'production',
): Alias[] {
  return environment === 'source'
    ? sourceModuleResolution()
    : distModuleResolution();
}
