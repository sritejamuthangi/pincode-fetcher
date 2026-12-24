import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

// Make fetch() return the given JSON instead of calling the real API.
const mockApiResponse = (data: unknown) => {
  window.fetch = jest.fn().mockResolvedValue({ ok: true, json: async () => data });
};

const search = (text: string) => {
  fireEvent.change(screen.getByRole('searchbox'), { target: { value: text } });
  fireEvent.click(screen.getByRole('button', { name: 'Search' }));
};

test('asks for input when the search box is empty', () => {
  render(<App />);
  fireEvent.click(screen.getByRole('button', { name: 'Search' }));

  expect(screen.getByRole('alert')).toHaveTextContent('Please enter a PIN code, ZIP code or address.');
});

test('shows post offices for an Indian PIN code, linked to Google Maps', async () => {
  mockApiResponse([
    {
      Status: 'Success',
      PostOffice: [
        {
          Name: 'Connaught Place',
          BranchType: 'Sub Post Office',
          DeliveryStatus: 'Delivery',
          District: 'New Delhi',
          State: 'Delhi',
          Pincode: '110001',
        },
      ],
    },
  ]);
  render(<App />);
  search('110001');

  expect(await screen.findByText('Connaught Place')).toBeInTheDocument();
  expect(screen.getByText('Sub Post Office')).toBeInTheDocument();
  expect(window.fetch).toHaveBeenCalledWith(
    'https://api.postalpincode.in/pincode/110001',
    expect.anything()
  );
  expect(screen.getByRole('link', { name: /Connaught Place/ })).toHaveAttribute(
    'href',
    'https://www.google.com/maps/search/?api=1&query=Connaught%20Place%20Post%20Office%2C%20New%20Delhi%2C%20Delhi%20110001%2C%20India'
  );
});

test('searches US ZIP codes and addresses worldwide', async () => {
  mockApiResponse([
    {
      place_id: 1,
      name: '90210',
      display_name: '90210, Los Angeles, California, United States',
      lat: '34.09',
      lon: '-118.41',
    },
  ]);
  render(<App />);
  search('90210');

  expect(await screen.findByText('Los Angeles, California')).toBeInTheDocument();
  expect(screen.getByText('United States')).toBeInTheDocument();
  expect(window.fetch).toHaveBeenCalledWith(
    expect.stringContaining('https://nominatim.openstreetmap.org/search?q=90210'),
    expect.anything()
  );
  expect(screen.getByRole('link', { name: /90210/ })).toHaveAttribute(
    'href',
    'https://www.google.com/maps/search/?api=1&query=34.09%2C-118.41'
  );
});

test('falls back to the worldwide search when a 6-digit code is not an Indian PIN', async () => {
  window.fetch = jest
    .fn()
    .mockResolvedValueOnce({ ok: true, json: async () => [{ Status: 'Error', PostOffice: null }] })
    .mockResolvedValueOnce({
      ok: true,
      json: async () => [
        { place_id: 2, name: '101000', display_name: '101000, Moscow, Russia', lat: '55.75', lon: '37.63' },
      ],
    });
  render(<App />);
  search('101000');

  expect(await screen.findByText('Moscow')).toBeInTheDocument();
  expect(screen.getByText('Russia')).toBeInTheDocument();
  expect(window.fetch).toHaveBeenCalledTimes(2);
});

test('tells the user when nothing is found', async () => {
  mockApiResponse([]);
  render(<App />);
  search('zzzz');

  expect(await screen.findByRole('alert')).toHaveTextContent('No results found for "zzzz"');
});

test('shows a friendly message when the network fails', async () => {
  window.fetch = jest.fn().mockRejectedValue(new TypeError('Failed to fetch'));
  render(<App />);
  search('Eiffel Tower');

  expect(await screen.findByRole('alert')).toHaveTextContent("Couldn't load results");
});
