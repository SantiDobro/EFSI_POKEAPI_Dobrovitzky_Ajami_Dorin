import { test, expect } from '@playwright/test'

// Estos tests corren contra la app levantada de verdad (npm run dev),
// no mockean fetch: pegan contra la pokeapi real.

test.describe('Flujo de busqueda - e2e', () => {
  test('el usuario busca pikachu y ve su card con datos', async ({ page }) => {
    await page.goto('/')

    await expect(page.getByRole('heading', { name: 'Mini Pokédex' })).toBeVisible()

    await page.getByPlaceholder('Ej: pikachu').fill('pikachu')
    await page.getByRole('button', { name: 'Buscar' }).click()

    // loading aparece y despues desaparece
    await expect(page.locator('#loading')).toBeVisible()
    await expect(page.locator('#loading')).toBeHidden({ timeout: 10000 })

    // la card final tiene el nombre, el numero de pokedex y el tipo
    await expect(page.locator('#resultado')).toBeVisible()
    await expect(page.getByText('pikachu')).toBeVisible()
    await expect(page.getByText('#025')).toBeVisible()
    await expect(page.getByText('electric')).toBeVisible()
  })

  test('el usuario busca con Enter en vez de click', async ({ page }) => {
    await page.goto('/')

    await page.getByPlaceholder('Ej: pikachu').fill('charizard')
    await page.getByPlaceholder('Ej: pikachu').press('Enter')

    await expect(page.getByText('charizard')).toBeVisible({ timeout: 10000 })
  })

  test('el usuario busca un pokemon inexistente y ve el mensaje de error', async ({ page }) => {
    await page.goto('/')

    await page.getByPlaceholder('Ej: pikachu').fill('noexisteesto123')
    await page.getByRole('button', { name: 'Buscar' }).click()

    await expect(page.getByText('Pokémon no encontrado 😢')).toBeVisible({ timeout: 10000 })
    await expect(page.locator('#resultado')).toHaveCount(0)
  })

  test('el usuario intenta buscar sin escribir nada', async ({ page }) => {
    await page.goto('/')

    await page.getByRole('button', { name: 'Buscar' }).click()

    await expect(page.getByText('Escribí un Pokémon')).toBeVisible()
  })
})
