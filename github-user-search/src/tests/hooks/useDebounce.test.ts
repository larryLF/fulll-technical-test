import { describe, it, expect, vi } from 'vitest';
import { renderHook, waitFor } from '@testing-library/react';
import { act } from '@testing-library/react';
import { useDebounce } from '../../hooks/useDebounce';

describe('useDebounce', () => {
  it('should return the initial value immediately', () => {
    const { result } = renderHook(() => useDebounce('initial', 300));

    expect(result.current).toBe('initial');
  });

  it('should debounce value changes', async () => {
    const { result, rerender } = renderHook(({ value, delay }) => useDebounce(value, delay), {
      initialProps: { value: 'initial', delay: 300 },
    });

    expect(result.current).toBe('initial');

    act(() => {
      rerender({ value: 'updated', delay: 300 });
    });

    // Should still be the old value immediately after rerender
    expect(result.current).toBe('initial');

    // Should update after delay
    await waitFor(() => {
      expect(result.current).toBe('updated');
    });
  });

  it('should handle rapid value changes correctly', async () => {
    const { result, rerender } = renderHook(({ value, delay }) => useDebounce(value, delay), {
      initialProps: { value: 'value1', delay: 100 },
    });

    act(() => {
      rerender({ value: 'value2', delay: 100 });
    });

    act(() => {
      rerender({ value: 'value3', delay: 100 });
    });

    act(() => {
      rerender({ value: 'value4', delay: 100 });
    });

    // Should skip intermediate values and only get the final one
    await waitFor(() => {
      expect(result.current).toBe('value4');
    });
  });

  it('should use custom delay', async () => {
    const { result, rerender } = renderHook(({ value, delay }) => useDebounce(value, delay), {
      initialProps: { value: 'initial', delay: 50 },
    });

    act(() => {
      rerender({ value: 'updated', delay: 50 });
    });

    // With 50ms delay, should update relatively quickly
    await waitFor(
      () => {
        expect(result.current).toBe('updated');
      },
      { timeout: 200 },
    );
  });

  it('should work with different types', async () => {
    const { result, rerender } = renderHook(({ value, delay }) => useDebounce(value, delay), {
      initialProps: { value: 0, delay: 100 },
    });

    expect(result.current).toBe(0);

    act(() => {
      rerender({ value: 42, delay: 100 });
    });

    await waitFor(() => {
      expect(result.current).toBe(42);
    });
  });

  it('should cleanup timeout on unmount', async () => {
    const clearTimeoutSpy = vi.spyOn(window, 'clearTimeout');

    const { unmount, rerender } = renderHook(({ value, delay }) => useDebounce(value, delay), {
      initialProps: { value: 'initial', delay: 300 },
    });

    act(() => {
      rerender({ value: 'updated', delay: 300 });
    });

    unmount();

    expect(clearTimeoutSpy).toHaveBeenCalled();
    clearTimeoutSpy.mockRestore();
  });
});
